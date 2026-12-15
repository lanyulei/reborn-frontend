# Notification channel plugins

A notification channel plugin delivers an already rendered message to the peer. Routing, template rendering, silencing, rate limiting and retry scheduling are all done by the platform; the plugin does exactly one thing: send it and report the result truthfully.

## How it is called {#call}

- Group: `notify`.
- Method: `send` only.
- Request and response are both JSON; the types are defined in `backend/kit/notifycontract/plugin.go`.
- A channel of type "Plugin" names in its configuration which plugin sends for it; this cannot be changed after creation.
- The plugin name must not be `email`, `webhook`, `dingtalk`, `wecom`, `feishu` or `plugin`: these are channel type literals and are rejected at registration.

## Request {#request}

```json
{
  "channel": {
    "id": "channel id",
    "name": "channel name",
    "biz_id": "business id",
    "config": { "url": "https://hooks.example.com/services/XXXX" }
  },
  "secret": "channel credential, may be empty",
  "sign_secret": "channel signing key, may be empty",
  "message": {
    "event_id": "event id",
    "event_type": "event type",
    "severity": 2,
    "title": "title",
    "subject": "subject",
    "body": "body",
    "format": "markdown",
    "recipient": "$bot",
    "send_key": "idempotency key",
    "payload": {}
  }
}
```

| Field                                    | Description                                                                                                                                                                                                                                             |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `channel.id`, `channel.name`             | The channel's id and name                                                                                                                                                                                                                               |
| `channel.biz_id`                         | The id of the business the channel belongs to                                                                                                                                                                                                           |
| `channel.config`                         | The JSON object filled into "Plugin config" on the channel form; its structure is defined by the plugin, up to 64KB; `{}` when empty. Do not have users put credentials here                                                                            |
| `secret`, `sign_secret`                  | The channel's credential and signing key in plaintext; absent when not configured. They appear in this one call only and must not be written to disk or logs. The channel page offers plugin channels only a "Credential" field, which maps to `secret` |
| `message.event_id`, `message.event_type` | The id and type of the event that produced the message                                                                                                                                                                                                  |
| `message.severity`                       | The event severity: 1 Info, 2 Warning, 3 Critical, 4 Fatal                                                                                                                                                                                              |
| `message.title`                          | The event title                                                                                                                                                                                                                                         |
| `message.subject`, `message.body`        | The subject and body rendered from the template                                                                                                                                                                                                         |
| `message.format`                         | Body format: `text`, `markdown`, `html`, `card`. The template's output format is passed through as is; the plugin handles it as its capabilities allow                                                                                                  |
| `message.recipient`                      | Recipient identifier: a fixed recipient configured in a route, a subscriber's target, or `$bot` (no recipient given; sent to the default target decided by the channel configuration)                                                                   |
| `message.send_key`                       | Idempotency key: retries of the same message carry the same key. Pass it when the peer supports deduplication                                                                                                                                           |
| `message.payload`                        | The raw payload of the event (JSON). Absent when the event has no payload or the payload is not valid JSON                                                                                                                                              |

## Response {#response}

```json
{
  "ok": false,
  "provider_msg_id": "",
  "error": "endpoint answered 429 Too Many Requests",
  "retryable": true,
  "retry_after_ms": 30000
}
```

| Field             | Description                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| `ok`              | Whether it was delivered to the peer                                                                       |
| `provider_msg_id` | Message id returned by the peer, may be empty. Shown as "Provider message ID" in the delivery log          |
| `error`           | Failure reason, filled when `ok` is false. Recorded in the delivery log and in dead letters                |
| `retryable`       | Whether the failure can be retried                                                                         |
| `retry_after_ms`  | Retry interval suggested by the peer (milliseconds); 0 means no suggestion. Only meaningful when retryable |

All fields except `ok` may be omitted. A negative `retry_after_ms` is treated as 0, one above a day is treated as a day, and the platform has its own backoff cap on top. When the response is not the agreed JSON, the send is treated as a non-retryable failure.

## Two ways to report failure {#failure}

- Return a response with `ok: false`. Use this when you need to give a retry interval.
- Return an error from the handler: with `*plugin.Error`, its `Retryable` says whether it can be retried.

The two are equivalent. Either way, be honest about retryability:

| Case                                                                      | Retryable |
| ------------------------------------------------------------------------- | --------- |
| Timeout, connection error, peer 5xx, peer rate limiting (429)             | Yes       |
| Wrong URL, authentication failure, invalid content, invalid configuration | No        |

Non-retryable failures go straight to dead letters and can be replayed from the [Dead Letters](/notify/trace/dlq) page. Reporting a non-retryable failure as retryable makes the platform retry for nothing; the other way round sends messages that could have succeeded to dead letters.

## How the platform handles call outcomes {#outcome}

Failures outside the plugin are classified by the platform and need no handling by the plugin, but knowing them helps when reading the delivery log:

| Case                                                                                                       | What the platform does                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The plugin returns `ok: true`                                                                              | Send succeeded; `provider_msg_id` is recorded                                                                                                                               |
| The plugin returns `ok: false`, or the handler returns `*plugin.Error`                                     | Handled by the plugin's `retryable`                                                                                                                                         |
| The handler returns another error or panics                                                                | Non-retryable (error codes `internal` and `panic` have `Retryable` false)                                                                                                   |
| Call timeout, or the plugin process unavailable (crashed, backing off, quarantined, process limit reached) | Retryable, and counted in the channel's circuit breaker statistics                                                                                                          |
| Request or response over the size cap, or the response is not the agreed JSON                              | Non-retryable                                                                                                                                                               |
| This instance has the plugin runtime disabled, has not loaded the plugin yet, or the bundle is disabled    | The task is put back and claimed again after about 15 seconds. No attempt is counted, nothing goes into the circuit breaker; the task is left to an instance that can do it |

Only retryable failures and successes count towards the circuit breaker; non-retryable failures are treated as a problem of the single message and do not affect the channel's health.

## Rules you must follow {#rules}

- Idempotency: the platform retries retryable failures, and sends in flight when a process crashed are repeated too. Pass `send_key` when the peer supports idempotency keys.
- Deadlines: the notify group's call timeout defaults to 2.5 seconds. Set a shorter timeout on the plugin's own outbound requests to leave room for the round trip; the example uses 2 seconds. The timeout can be adjusted per bundle in [Plugins](/system/plugin), see [Resource and call limits](plugin-manage.md#limits). A process whose calls time out 3 times in a row is treated as hung and killed and restarted.
- Concurrency: handlers are called concurrently; the notify group allows at most 32 calls in flight by default, and the rest queue. Do not use unprotected global state.
- Size: request body cap 4MiB, response body cap 4MiB by default.
- Credentials: never write them to disk, never print request content. Do not include full URLs in error messages either — the path of a webhook URL is often the token.
- Configuration validation: the platform only guarantees that `channel.config` is a JSON object up to 64KB; validate its keys yourself. When validation fails, report a non-retryable failure and name the offending field in the error message.
- Document it: the channel form cannot know which configuration fields your plugin needs. Write the meaning of each "Plugin config" key and of "Credential" into your plugin's own documentation and hand it to whoever configures channels.

## Example {#example}

`backend/notify/examples/channel-plugin/main.go` is a complete example: it POSTs the message as JSON to the https URL in the channel configuration, sends the channel credential as the `Authorization: Bearer` request header and the `send_key` as the `Idempotency-Key` request header. It demonstrates all of the rules above:

| Outcome from the peer                 | What the example reports                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| 2xx                                   | Success; `provider_msg_id` taken from the `X-Request-Id` response header           |
| 429, 5xx                              | Retryable; `retry_after_ms` taken from the `Retry-After` response header (seconds) |
| Any other status code                 | Non-retryable                                                                      |
| Connection error, timeout             | Retryable; the URL is removed from the error message                               |
| URL in the configuration is not https | Non-retryable                                                                      |

Its channel configuration looks like:

```json
{
  "url": "https://hooks.example.com/services/T000/B000/XXXX",
  "username": "reborn"
}
```

## Using it in the product {#use}

After the plugin is registered, create a channel of type "Plugin" in [Channels](/notify/channel):

| Form field      | Description                                                                                                                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Plugin"        | Lists every plugin registered under the notification channel group, shown as "display name (plugin name)". Plugins whose bundle is disabled carry " (disabled)" and cannot be chosen. Cannot be changed after creation |
| "Plugin config" | A JSON object, up to 64KB, passed to the plugin unchanged as `channel.config`                                                                                                                                          |
| "Credential"    | Optional, passed to the plugin unchanged as `secret`                                                                                                                                                                   |

From then on the channel takes part in routing, templates and subscriptions like a built-in channel: all plugin channels count as one type wherever things are divided by type, such as templates, subscriptions and rate limit defaults. "Test" on the channel's row verifies the plugin immediately; the recipient can be "The channel default target ($bot)".

A plugin still referenced by a channel cannot have its bundle deleted, and an upgrade cannot drop it.

Notify service instances without the plugin runtime enabled, without the plugin loaded, or with the bundle disabled put tasks for plugin channels back, leaving them to an instance that can do them. Notification channel plugins take effect only under the notify service's sender role.
