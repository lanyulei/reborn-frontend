# Resource collector plugins

A resource collector plugin reads resources out of an external system and returns them in the platform's resource model. Reconciliation, writing and disappearance detection are all done by the platform; the plugin is only responsible for listing resources "truthfully and completely".

## How it is called {#call}

- Group: `cmdb`.
- Method: `discover` only.
- Request and response are both JSON; the types are defined in `backend/kit/cmdbcontract/plugin.go`.
- When a sync source's "Provider" is not a built-in provider, the platform treats it as a plugin name and calls the plugin of that name. Plugin names therefore cannot collide with built-in providers (`aliyun`, `tencent`, `aws`, `vmware`, etc.); a collision is rejected at registration.

## Declare resource types in the manifest {#models}

A collector plugin must declare in its manifest which resource types (model codes) it writes, 1 to 16 per plugin, without duplicates:

```go
var manifest = contract.Manifest{
	Bundle:  "demo_pack",
	Group:   contract.GroupCMDB,
	Version: version,
	Plugins: []contract.ManifestPlugin{
		{Name: "demo_hosts", Title: "Demo host", Models: []string{cmdbcontract.ModelCloudHost}},
	},
}
```

This declaration does two things:

- When the collected result contains a resource type outside the declaration, the whole run fails.
- The platform uses it to scope disappearance detection: for a declared type that was not collected this time, it still checks whether the resources have disappeared.

Model codes can be looked up in [Models](/cmdb/model). To add or remove resource types, change the manifest and publish a new version as an [Upgrade](plugin-publish.md#upgrade).

## Request {#request}

```json
{
  "source_id": "sync source id",
  "source_name": "sync source name",
  "env": "prod",
  "config": { "endpoint": "https://api.example.com", "page_size": 100 },
  "credential": "credential in plaintext",
  "cursor": ""
}
```

| Field                      | Description                                                                                                                                    |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `source_id`, `source_name` | The sync source's id and name                                                                                                                  |
| `env`                      | The default environment id configured on the sync source; absent when not configured                                                           |
| `config`                   | The JSON object filled into "Plugin config" on the sync source form; its structure is defined by the plugin, up to 64KB                        |
| `credential`               | The credential in plaintext; appears in this one call only. Its format is defined by the plugin and documented in the plugin's own description |
| `cursor`                   | The `next_cursor` returned by the previous page; absent on the first page                                                                      |

Across the pages of one run, only `cursor` differs.

## Response {#response}

```json
{
  "resources": [
    {
      "model_code": "cloud_host",
      "external_id": "i-001",
      "name": "web-1",
      "attrs": {
        "provider": "other",
        "instance_id": "i-001",
        "private_ip": "10.0.0.1"
      },
      "relations": [
        {
          "type": "relation type code",
          "direction": "outgoing",
          "peer_model": "cloud_vpc",
          "peer_external_id": "vpc-001"
        }
      ]
    }
  ],
  "next_cursor": "100"
}
```

| Field         | Description                                                                                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `model_code`  | Resource type code; must be within the manifest's declaration                                                                       |
| `external_id` | Unique identifier in the external system; must be stable within one sync source. 1 to 128 characters, no leading or trailing spaces |
| `name`        | Display name, may be empty, at most 128 characters                                                                                  |
| `attrs`       | Attributes, may be empty. Keys are field codes of the model; keys the model does not define are dropped. At most 256                |
| `relations`   | Relations to other resources of the same run, may be empty, at most 64. All four fields are required, see the table below           |
| `next_cursor` | Cursor of the next page; empty means the run is finished. Must differ from this request's `cursor`                                  |

The fields of each entry in `relations`:

| Field              | Description                                              |
| ------------------ | -------------------------------------------------------- |
| `type`             | Relation type code                                       |
| `direction`        | Direction, only `outgoing` or `incoming`                 |
| `peer_model`       | Type code of the peer resource                           |
| `peer_external_id` | External id of the peer resource, at most 128 characters |

## Paging {#paging}

- At most 5000 resources per page. Always paginate on large data sets; the response body also has a size cap (16MiB by default for the collector group).
- The platform calls again with the previous page's `next_cursor` until it is empty. The meaning of the cursor is defined by the plugin; the platform only passes it back unchanged.
- When the returned `next_cursor` equals this request's `cursor`, the platform judges there is no progress and the whole run fails.
- One run has at most 10000 pages; more than that counts as a failure.
- If any page fails, the whole run fails: no reconciliation happens, and resources that were not collected are not mistakenly judged to have disappeared.

## How the platform validates the result {#validation}

Plugin output is treated as untrusted. If any check below fails, the whole run fails and the reason is recorded in the sync source's runs:

| Check                                | What the failure message contains      |
| ------------------------------------ | -------------------------------------- |
| The response is the agreed JSON      | returned a malformed response          |
| At most 5000 per page                | resources in one page                  |
| Resource type within the declaration | which it is not registered for         |
| External id is valid                 | external_id … must be 1-128 characters |
| Display name not too long            | is longer than 128 characters          |
| At most 256 attributes               | has more than 256 attributes           |
| At most 64 relations                 | has more than 64 relations             |
| All four relation fields present     | has a malformed relation               |
| The cursor progresses                | returned the same cursor twice         |
| At most 10000 pages                  | did not finish within 10000 pages      |

## Rules you must follow {#rules}

- Idempotency: after a process crash the whole run starts over. Collection should be read-only.
- Completeness: one run must list every resource within the declared scope. Returning only part of it gets the rest judged as disappeared. When you cannot get everything, fail the run instead of returning a partial result.
- Strict validation: one malformed resource fails the whole run; nothing is partially written, see [How the platform validates the result](#validation).
- Deadlines: the collector group's call timeout defaults to 60 seconds and applies per page. When a single page takes long, reduce the page size or raise the timeout in [Plugins](/system/plugin), see [Resource and call limits](plugin-manage.md#limits).
- Concurrency: at most 16 calls in flight by default, and several sync sources may call the same plugin at once. Do not use unprotected global state.
- Credentials: never write them to disk, never print request content.
- Errors: return `*plugin.Error`; do not mark things like wrong credentials as retryable, since retrying them is pointless. Error messages go into the runs; do not include credentials.
- Document it: the sync source form cannot know which configuration fields your plugin needs. Write the meaning of each "Plugin config" key and the format of "Credential" into your plugin's own documentation.

## Example {#example}

`backend/cmdb/examples/collector-plugin/main.go` is a minimal example: it accesses no external system and returns the hosts listed in the sync source configuration as the collection result, to demonstrate paging cursors and how to write resources. The cursor is the index of the next host; `page_size` defaults to 100 when empty or above 5000; an empty credential produces a non-retryable error. The configuration looks like:

```json
{
  "hosts": [{ "id": "i-001", "name": "web-1", "private_ip": "10.0.0.1" }],
  "page_size": 100
}
```

## Using it in the product {#use}

After the plugin is registered, create a sync source in [Sync](/cmdb/sync):

| Form field      | Description                                                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Provider"      | After the built-in providers, the registered collector plugins are listed, shown as "display name (plugin name)". Plugins whose bundle is disabled carry " (disabled)" and cannot be chosen |
| "Plugin config" | A JSON object, up to 64KB, passed to the plugin unchanged as `config`                                                                                                                       |
| "Credential"    | Required at creation, 1 to 512 characters, passed to the plugin unchanged as `credential`. Stored encrypted and never returned by any API                                                   |

A plugin still referenced by a sync source cannot have its bundle deleted, and an upgrade cannot drop it.

Collector plugins take effect only under the CMDB data plane's worker role. How sync tasks are assigned:

- Tasks are preferentially left to instances that have the plugin loaded and enabled.
- When no instance can take it within two minutes (bundle disabled, or the files published to no instance), any instance claims the task and it ends in failure.
- When the instance that claims a task has not loaded the plugin, it syncs with the registry once and retries immediately; if it still is not there, the run fails with plugin … is not loaded on this instance.
