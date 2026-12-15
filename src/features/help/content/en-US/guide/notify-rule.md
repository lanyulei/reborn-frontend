# Routes, silences and subscriptions

This page explains how events are dispatched and suppressed: notification routes, silence rules and personal subscriptions, and how to locate the reason with Delivery Trace when a notification did not go out. The overall flow is in [Notifications overview](notify-overview.md#flow); channels and templates are in [Channels and templates](notify-channel.md).

## Notification routes {#route}

A route answers "which kind of events, to which channels, to whom". [Routes](/notify/rule/route) is a tab under "Rules".

An event walks exactly one route: among all enabled routes of the event's business, those whose event pattern, minimum severity and tags all match count as hits; when several hit, the highest priority wins; on equal priority the more specific event pattern wins (exact before prefix wildcard, prefix wildcard before `*`). When no route hits, the event produces no notification.

A route takes effect after up to about 10 seconds. The list filters by keyword (name or event pattern), business and enabled state.

### Create a route {#route-create}

Click "Create route"; the "Create Route" permission is required.

1. "Business": empty means `default`; cannot be changed after creation.
2. "Event pattern": required; see [Event patterns](notify-overview.md#event-pattern) for the forms, for example `monitor.alert.*`.
3. "Name" and "Description": optional; the name shows in the list, at most 64 characters; the description at most 255.
4. "Min severity": an event matches only at or above it; default "Info", that is, no restriction.
5. "Priority": 1-9, 1 highest, default 5.
6. "Tag match": click "Add tag condition" and fill key and value. An event matches only when all the corresponding payload fields are equal; up to 16 pairs, keys at most 64 characters and values at most 255; empty means no tag restriction. A key is first looked up among the top-level payload fields; nested fields use a dot-separated path, and Monitoring labels are written `labels.<label>`.
7. "Target channels": select 1-50 channels; only channels of the route's business are listed. On a hit, every enabled channel sends.
8. Recipients:
   - "Fixed recipients": addresses for email channels; type and press Enter, up to 100, each at most 255 characters. SMS and voice channels take the phone numbers among them (a plus sign and country code allowed); the email channel does not treat a phone number as an email, so both kinds can be written together, see [SMS and voice call notifications](notify-telecom.md#recipients). Webhook and DingTalk, WeCom, Feishu bot channels ignore this field; plugin channels send once per entry, or to the channel's default target when empty.
   - "Add subscribers": with it on, users who subscribed to this kind of event with "Email" also receive the email, deduplicated against fixed recipients; users who chose "SMS" or "Voice call" receive an SMS or call when the route has a matching channel.
   - These two only apply when the event carries no recipients of its own. When it does (an alert rule with named recipients, an alert subscription, an escalation notification), the email goes only to the event's recipients, and neither fixed recipients nor subscribers receive it.
9. Fill in the three aggregation fields as needed, see [Aggregation and suppression](#aggregate).
10. Check "Enabled" and submit; on by default.

The "Recipient policy" column of the list summarises where recipients come from, for example "Fixed 3 + subscribers".

> [!WARNING]
> When the target channels include an email channel, "Fixed recipients" must be configured or "Add subscribers" turned on; the form refuses to save without either. This holds even when events usually carry their own recipients (an alert rule with named recipients — the email then goes to the event's recipients); it guarantees the email still has an address when an event carries none. Webhooks post to the channel's own URL and DingTalk, WeCom and Feishu bots post to the channel's own group, so they can leave it empty.

### How to write routes {#route-examples}

A few common forms:

| Goal                                                              | Event pattern            | Other settings                                                                                                        |
| ----------------------------------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| All Monitoring alerts to the ops group                            | `monitor.alert.*`        | Target channels: a group bot                                                                                          |
| Alert subscription notifications into the group too               | `monitor.subscription.*` | Subscriptions produce a different kind of event, outside `monitor.alert.*`; needs its own route                       |
| Critical and above also by email                                  | `monitor.alert.*`        | Min severity "Critical", higher priority, target channels: group bot and email together                               |
| On-call notifications to the person on duty and read to the group | `oncall.*`               | Target channels: email and a group bot                                                                                |
| Platform self-monitoring to the ops group                         | `monitor.engine.*`       | Notifications of persistently unavailable data sources and persistently failing rules; also outside `monitor.alert.*` |
| Only S1 incident notifications                                    | `incident.s1.*`          | The incident severity is the second segment of the event type                                                         |
| Catch-all so no event is left without a route                     | `*`                      | Lower the priority, for example 9                                                                                     |
| Verify a channel                                                  | `notify.test`            | Target channels: the channel under test                                                                               |

Because an event walks only the highest-priority hit, the "Critical and above also by email" row must also select the group bot, otherwise critical alerts only go by email and no longer reach the group.

The event types of each module are in [Built-in event types](notify-overview.md#event-types). Monitoring, On-call and other modules come with built-in routes at installation; on a fresh installation their "Target channels" are empty — edit them and add the channel instead of creating new ones, see [Routes used by Monitoring](monitor-notify.md#routes).

### Aggregation and suppression {#aggregate}

A burst of similar events in a short time floods channels; a route can merge them into one send:

- "Aggregation window (s)": 0 means no aggregation, the default; otherwise 30-300. When the event carries a group key and no recipients of its own, events of the same group within the window merge into one notification.
- "Suppression threshold": once the event count of a group exceeds it, only a digest is sent instead of listing each; default 500, 1 to 100000.
- "Suppression duration (min)": after the threshold is exceeded, the same group stays silent for this long; default 30, 1 to 1440.

For Monitoring, the group is decided by the rule's "Aggregation key label", see [Notification settings in a rule](monitor-notify.md#rule-notify).

Events that are not aggregated:

- Events without a group key.
- Events carrying their own recipients. Alerts with named recipients, alert subscriptions and escalation notifications belong here, so for Monitoring usually only rules with all recipients empty are aggregated by the route.
- Events produced by channel tests.

What arrives has two shapes. Example: with a 60-second aggregation window and 5 events of one group within a minute, each channel receives one notification after the window closes, stating that 5 were merged and listing the samples (up to 20); if the group's event count exceeded the suppression threshold, the notification becomes a count-only digest, and further events of the group are not sent within the suppression duration — their status is "Silenced".

In Delivery Trace, the merged events have no dispatch of their own; the dispatch is recorded on the first event of the group. Expand it and the "Aggregation" row states how many were merged and whether it is digest mode. When the route is deleted before the window closes, the group's events are relabelled "Routing failed". When at window close the route has no usable channel or recipient (all channels disabled, say), the summary cannot go out and the group still shows "Routed" but without a dispatch.

### Edit and delete {#route-edit}

Editing needs the "Edit Route" permission, deleting the "Delete Route" permission. The business cannot be changed on edit, and target channels remain limited to the same business; saving with "Name" or "Description" cleared removes them. After a route is deleted, dispatches already created still complete. Turn off "Enabled" for a route you do not currently use; disabled routes do not take part in matching.

## Silence rules {#silence}

[Silence rules](/notify/rule/silence) suppress notifications under given conditions, for example no low-severity reminders at night. An event matched by any enabled silence rule is suppressed and never reaches routing.

### Create a silence rule {#silence-create}

Click "Create silence rule"; the "Create Silence Rule" permission is required.

1. "Business" and "Event pattern": same as routes.
2. "Name" and "Description": optional, same length limits as routes.
3. "Max severity": only events at or below this level are silenced; default "Warning". So by default "Critical" and "Fatal" events are unaffected by silences.
4. "Restrict time window":
   - Off: silenced all day.
   - On: fill "Window start", "Window end" and "Time zone", and events are silenced only within that span each day. Start and end are required, 24-hour, minute precision, and must differ; crossing midnight is supported, for example 22:00 to 08:00 covers the night. The time zone is an IANA name, for example `Asia/Shanghai`; empty means UTC.
5. Check "Enabled" and submit; on by default.

The list filters by keyword (name or event pattern), business and enabled state. The "Time window" column shows the span and time zone; "Always" when there is no restricted window.

Silence rules act per business: they apply to every matching event of the filled business regardless of the module it came from; events of other businesses are unaffected. They take effect after up to about 10 seconds. A silenced event shows "Silenced" as the "Routing status" in [Events](/notify/trace/event); it gets no dispatch and is never sent later.

### Edit and delete {#silence-edit}

Editing needs the "Edit Silence Rule" permission, deleting the "Delete Silence Rule" permission. The business cannot be changed on edit; saving with "Restrict time window" off clears the window and the rule becomes all-day. Turn off "Enabled" for a rule you do not currently use; after deletion the rule no longer takes part in matching.

### Examples {#silence-example}

To stop low-severity on-call reminders at night, create a silence rule with "Event pattern" `oncall.*`, "Max severity" left at "Warning", "Restrict time window" turned on, 22:00 to 08:00 and time zone `Asia/Shanghai`.

To block only certain alerts, prefer the [mute rules](monitor-alert.md#silence) of Monitoring: they control by rule and label more finely and leave a record in the alert timeline.

> [!WARNING]
> The default "Max severity" of a silence rule is "Warning", and the severity of channel test events is also "Warning". A silence rule whose event pattern is `*` silences channel tests along with everything else.

## Subscriptions {#subscription}

[Subscriptions](/notify/subscription) let users decide for themselves whether to receive a kind of event by email, SMS or call. A subscription only works when all three hold:

- The event carries no recipients of its own. Alerts from rules with named recipients, alert subscription notifications, escalation notifications, and other notifications addressed to specific people (workflow to-dos, for example) carry recipients; subscriptions do not affect them.
- The matched route has "Add subscribers" on.
- The route's target channels include a channel of the kind: subscribing to "Email" needs an email channel; "SMS" or "Voice call" needs an SMS or voice channel.

So it suits notifications without addressees: the on-call daily digest, alert rules with recipients left empty, events pushed in by external systems.

### Create a subscription {#subscription-create}

Click "Create subscription"; the "Save Subscription" permission is required.

1. "Subscriber": empty means yourself. Filling another user's ID manages the subscription for them and requires an administrator. Only a user ID (UUID format) can be entered; there is no user picker.
2. "Business": empty means `default`; a subscription matches only events of the same business. When your role carries a notify business scope, only businesses within it can be chosen.
3. "Event pattern": written the same way as routes.
4. "Channel preferences", at least one:
   - "Email": with "Subscribe" on, the address comes from the email in the user's profile.
   - "DingTalk", "WeCom", "Feishu": choose "Subscribe (default binding)", or "Specific target group" and fill the group identifier on the right (required, at most 64 characters), for example `$group:ops`. These three bot channels always send to the group bound to the channel itself; whenever the route matches, it sends — the choice here does not change which group the message goes to, nor make it send more or less. For now these three are only recorded and have no effect on delivery; what actually works are "Email", "SMS" and "Voice call".
   - "SMS" and "Voice call": one switch each; on, they send to the phone number in the user's profile — there is no target to fill in. Nothing is received when the profile has no number.
   - Keep "Not subscribed" for a channel you do not want to receive on.
5. Check "Enabled" and save; on by default.

One subscriber, business and event pattern has exactly one subscription; saving again overwrites the channel preferences. That is why these three are locked on edit — to change them, create another subscription.

Webhook and plugin channels are not personal and cannot be subscribed to.

### View, edit and delete {#subscription-manage}

The list shows only your own subscriptions by default; it filters by keyword (event pattern), subscriber and enabled state, and the "Channel preferences" column lists the subscribed channels and target groups. An administrator can type a user ID into the "Subscriber" filter to view someone else's subscriptions; a non-administrator typing another person's ID is rejected.

- "Edit": needs the "Save Subscription" permission; only the channel preferences and "Enabled" can change. Turn off "Enabled" when you do not want to receive for a while.
- "Delete": needs the "Delete Subscription" permission; after confirming, the subscription is deleted and the same business and event pattern can be subscribed to again.

Non-administrators can only edit and delete their own subscriptions.

> [!NOTE]
> A subscription to email produces no email when the user's profile has no email address; the same holds for SMS or calls without a phone number. Complete the profile first.

## Troubleshooting deliveries {#trace}

[Delivery Trace](/notify/trace) has four tabs arranged along the life of a notification; you can drill down by ID between them.

| Tab                                         | One row is                                                    | What to look at                                                                  |
| ------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [Events](/notify/trace/event)               | One event                                                     | "Routing status"; expand for payload and recipients; "View dispatches", "Resend" |
| [Dispatches](/notify/trace/dispatch)        | One send of an event to one recipient target over one channel | "Status", "Attempts", "Last error"; "View deliveries"                            |
| [Delivery Logs](/notify/trace/delivery-log) | Every attempt of a dispatch                                   | "Result", "Latency", "Failure reason"                                            |
| [Dead Letters](/notify/trace/dlq)           | Dispatches that were never sent                               | "Failure reason", "Replay state"; "View dispatches", "View deliveries"           |

Filters of each tab and what else you can see:

| Tab           | Filters                                                  | What else you can see                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Events        | "Business", "Event type", "Routing status", "Time range" | Columns "Severity", "Source", "Publish state", "Publish attempts". Expanded rows add "Event ID", "Next publish time", "Dedup key", "Group key", "Explicit recipients" (the event's own recipients; without them the route's recipient policy applies) and "Payload"                                                                                                                                                                                         |
| Dispatches    | "Event ID", "Channel", "Status", "Time range"            | Expanded rows add "Dispatch ID", "Idempotency key", "Render template" (which template and version, or "Built-in default template"), "Aggregation", "Rendered subject", "Rendered body" and "Raw snapshot"; SMS and voice dispatches add "Matched user", voice dispatches "Provider receipts" (call outcome and key presses), see [Reading the results](notify-telecom.md#trace). Dispatches not yet sent show the rendered content as rendered at send time |
| Delivery Logs | "Dispatch ID", "Channel", "Result", "Time range"         | One row per attempt: "Attempt #", "Result", "Latency", "Provider message ID" (the message id returned by the other platform, useful when querying them) and "Failure reason"                                                                                                                                                                                                                                                                                |
| Dead Letters  | "Event ID", "Channel", "Replay state", "Time range"      | "Dispatch ID", "Recipient", "Attempts", "Failure reason", "Moved at"                                                                                                                                                                                                                                                                                                                                                                                        |

"Event type", "Event ID" and "Dispatch ID" are exact matches. When you jump in with "View dispatches" or "View deliveries" from the level above, the ID is already filled into the filter; clear it to see everything.

> [!NOTE]
> Without a "Time range" selected, the four tabs show only the last 7 days, and one query cannot span more than 90 days. For older records — or when "View dispatches" from an event 7 days ago shows an empty list — select the time range manually.

Delivery records are not kept forever; they are cleaned up when due. Default retention: events, dispatches and dead letters 180 days, delivery logs 90 days; deployments can adjust this, and the deployment configuration is authoritative.

### Status transitions {#states}

The "Routing status" of an event:

| Status           | Meaning                                                                               | Afterwards                                                                   |
| ---------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| "Received"       | The event is stored, waiting to be processed                                          | Becomes one of the three below once processed                                |
| "Routed"         | A route matched; dispatches were created or the aggregation window was entered        | See the dispatches for where it went                                         |
| "Silenced"       | Suppressed by a silence rule, or the group is inside the route's suppression duration | Not sent, never sent later                                                   |
| "Routing failed" | No route matched, or the matched route resolved no channel and no recipient           | Not sent. After fixing the configuration you can [resend the event](#resend) |

A "Publish state" of "Pending" means the event is still waiting to be picked up by the notification service; "Published" means it was picked up and processed. On a transient error while processing (a failed subscriber lookup, for example) the event stays "Received" and retries later, with the interval doubling from 5 seconds; "Publish attempts" counts the deferrals and "Next publish time" is the next processing moment. By default the 5th failure records "Routing failed".

The "Status" of a dispatch:

| Status        | Meaning                                                                 | Afterwards                                                                                                                                |
| ------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| "Pending"     | Waiting to be sent                                                      | Becomes "Sending" when its turn comes. Stays here while the channel is disabled, throttled or in circuit break, without counting attempts |
| "Sending"     | Being sent to the channel                                               | Success becomes "Sent"; a retryable failure becomes "Retrying"; retries exhausted or not retryable becomes "Dead letter"                  |
| "Sent"        | The channel accepted it                                                 | Terminal                                                                                                                                  |
| "Retrying"    | The last attempt failed, waiting for "Next retry"                       | Sent again when the time comes                                                                                                            |
| "Dead letter" | Never sent in the end; for voice calls this includes an unknown outcome | Terminal, with one more row in Dead Letters; it can be [replayed](#replay)                                                                |
| "Skipped"     | Deliberately not sent, not a fault                                      | Terminal, no retry, no dead letter. Appears only on SMS and voice channels; see "Last error" for the reason                               |

"Skipped" has two causes: the number was just notified (minimum interval or hourly limit), or the alert was already acknowledged, transferred, closed or recovered, so SMS messages and calls not yet sent are dropped. See [Deduplication and rate limiting](notify-telecom.md#dedup).

The "Replay state" of a dead letter: "Not replayed" becomes "Pending replay" via "Mark for Replay", and "Replayed" once the system generates a new dispatch; it cannot go back.

### Locate step by step {#trace-steps}

1. Open "Events" and find the event by "Event type" (exact match) and "Time range"; without a time range only the last 7 days are listed. A successful channel test shows the event ID in the dialog — click it to jump there. When the event cannot be found, the module that produced the notification never handed it over; go back to that module — for Monitoring see [No notification arrived](monitor-notify.md#faq-no-notice).
2. Read the "Routing status":
   - "Received": not processed yet. Stuck here for long means the notification service is not processing events; contact an administrator.
   - "Silenced": suppressed by a silence rule, or the group is inside the route's suppression duration. Find the matching rule in [Silence Rules](/notify/rule/silence).
   - "Routing failed": no route matched, or the matched route has no usable channel (target channels empty, disabled or deleted), or the recipients resolved to nothing — an email channel with neither fixed recipients nor subscribers with emails, or an event recipient whose profile has no email. Check in [Routes](/notify/rule/route) that the event pattern, minimum severity, tag match and business agree, and that the target channels are enabled. When the route was just created or edited, the event may predate the configuration taking effect (up to about 10 seconds); fix it and click "Resend" on the event.
   - "Routed": continue.
3. Click "View dispatches". No dispatch at all usually means the event entered the route's aggregation window: when it closes, the merge becomes one send recorded on the first event of the group.
4. Read the dispatch "Status":
   - "Pending" or "Sending": being processed.
   - "Sent": the channel accepted it. When it still does not show on the other side, check the address, the group of a group bot, or the spam folder.
   - "Retrying": the last attempt failed and it will retry at "Next retry"; see "Last error" for the reason. Intervals stretch with each retry, see [Retries and dead letters](#retry).
   - "Dead letter": retries exhausted, or an error retrying cannot fix; handle it in "Dead Letters".
   - Stuck in "Pending" for long: the channel is disabled (the dispatch waits for it to be enabled again), throttled, inside a [circuit break](#breaker), or its credential is temporarily unavailable.
5. Expand the dispatch to see "Render template", "Rendered subject" and "Rendered body" and confirm the content is what you expect.
6. Click "View deliveries" for the "Result" and "Failure reason" of each attempt. Common causes are wrong credentials, an unreachable address, timeouts or throttling by the other side; fix the configuration in [Channels](/notify/channel) accordingly.

### Retries and dead letters {#retry}

A dispatch is attempted at most 6 times: the first send plus 5 retries. The wait after each failure lengthens:

| After failure | Wait about |
| ------------- | ---------- |
| 1st           | 30 seconds |
| 2nd           | 2 minutes  |
| 3rd           | 8 minutes  |
| 4th           | 30 minutes |
| 5th           | 2 hours    |

The actual wait is randomly stretched by up to a fifth more; when the other side returns a longer retry hint, its value is used, capped at 2 hours. From the first failure to the 6th attempt takes about 2 hours 40 minutes, during which the dispatch shows "Retrying". A 6th failure moves it to dead letters.

These errors cannot be fixed by retrying; the first failure goes straight to dead letters:

| Cause                                                                                      | Typical content of "Failure reason"                                                                 |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Channel deleted                                                                            | `channel deleted`                                                                                   |
| Template rendering failed                                                                  | Starts with `render:`                                                                               |
| Invalid email recipient address                                                            | `invalid recipient`                                                                                 |
| Mail server rejected explicitly (auth failure, no such recipient, 5xx)                     | The server's response                                                                               |
| "STARTTLS" on but the mail server does not support it                                      | `smtp server does not support STARTTLS`                                                             |
| Webhook returned 4xx (except 408, 429)                                                     | `webhook responded` plus the status code                                                            |
| Webhook target URL rejected by the outbound address policy                                 | A message saying the target host is not allowed                                                     |
| Group bot platform rejected explicitly (bad credential, wrong signature, keyword mismatch) | `robot error` plus the platform's error code and message, or `robot responded` plus the status code |
| Rendered template exceeds 64KB                                                             | Starts with `render:`, saying the output exceeds 64KB                                               |
| The event was already cleaned up per retention                                             | `source event not found`                                                                            |
| Voice call with unknown outcome (no answer after the request went out)                     | Starts with `call outcome unknown, not retried to avoid a duplicate call`                           |
| The sending instance died mid-call                                                         | Starts with `lease expired mid-call; outcome unknown`                                               |

Timeouts, network errors, 5xx responses and throttling by the other side are retryable; a template rendering timeout is treated as retryable too. Voice calls are the exception: when the request went out but the outcome is unknown, it does not retry automatically, to avoid calling twice — replay it by hand from Dead Letters; the daily quota and per-number interval already consumed are not returned. When the request definitely did not go out, or the provider explicitly returned a retryable error, it still retries automatically. SMS is unaffected, see [Failures and retries](notify-telecom.md#retry). A disabled, throttled or broken channel is not a failure; the dispatch does not go to dead letters, it just waits.

### Channel circuit breaker {#breaker}

When a channel sends at least 10 times within one minute and more than half fail, the system pauses sending to it for 60 seconds, to avoid hammering a target that is already down. During the pause its dispatches stay "Pending" without counting attempts; after 60 seconds one dispatch is let through to probe — success restores normal sending, failure pauses for another 60 seconds.

Only outcomes that reflect the channel's own availability count: successful sends, plus retryable failures such as timeouts, network errors, 5xx responses and throttling. Non-retryable failures such as wrong credentials or invalid addresses do not count and never trip the breaker.

### Resend an event {#resend}

When a wrong route or template made an event go out wrong, fix the configuration and click "Resend" on the event in "Events"; the "Resend Event" permission is required. Resending creates a new event with the original's type, severity, title, payload and recipients and walks it through routing, templates and sending again, so every matching channel receives the notification once more; the new event appears at the top of the list with source "Internal". It does not carry the original's dedup key; resending an event produced by a channel test still sends only to the channel that was tested then.

Resend versus replaying a dead letter: resend targets the whole event and sends again on every matched channel; replaying a dead letter only re-sends the one dispatch that failed. When only individual channels failed, replay the dead letter to avoid sending another copy to those who already received it.

The same event (including events resent from it) can be resent once every 10 seconds.

### Replay dead letters {#replay}

After the channel configuration is fixed, failed notifications are not sent again automatically. In "Dead Letters", click "Mark for Replay" on a row whose "Replay state" is "Not replayed"; the "Mark for Replay" permission is required. The state becomes "Pending replay", and "Replayed" once the system regenerates the dispatch. Each dead letter can be replayed once.

The replay creates a brand-new dispatch: the content is re-rendered with the current template, the retry count starts over, and it still goes to the original channel and recipient target. If it fails again and exhausts its retries, a new dead letter appears and can itself be replayed. When the original channel was deleted you can still mark it for replay, but the new dispatch lands in dead letters again at once; in that case use [resend the event](#resend) instead and let the event walk the current routes again.

Before replaying, make sure the notification is still worth sending: a replayed, outdated alert notification causes disturbance rather than help.

## FAQ {#faq}

### A channel test created the event, but no message arrived {#faq-test}

A test event needs a matching route to be sent. Look at the "Routing status" of the event in "Events"; when it is "Routing failed", add a route matching `notify.test` as described in [Test a channel](notify-channel.md#test).

### After adding a new route, notifications that used to arrive stopped {#faq-priority}

An event walks only the highest-priority matching route. When the new route's event pattern covers the original events and its priority is higher or equal, the old route may stop applying. Give the new route every channel and recipient it needs, or adjust the priority and match range of the two routes.

### Subscribed but nothing arrives {#faq-subscription}

Check in order: whether the event carries its own recipients (expand the row in Events and read "Explicit recipients" — with content there, the email goes only to those people and subscriptions do not apply; most Monitoring notifications are like this); whether the matched route has "Add subscribers" on; whether the route's target channels include the matching kind — subscriptions only work for email, SMS and voice calls; whether the subscription's business and event pattern match the event; whether the subscription is enabled; and whether the profile has an email for email subscriptions, or a phone number for SMS or calls.

### The list is empty, or a business or channel is required {#faq-biz-scope}

Your role carries a notify business scope. The lists need a "Business" selected first, and Dispatches, Delivery Logs and Dead Letters need a channel, see [Business scope](notify-overview.md#biz-scope).

### A Monitoring notification was not sent {#faq-monitor}

First confirm on the alert detail's timeline that the alert side did initiate the notification, then come back here and follow [Locate step by step](#trace-steps). The checking order on the alert side is in [No notification arrived](monitor-notify.md#faq-no-notice).
