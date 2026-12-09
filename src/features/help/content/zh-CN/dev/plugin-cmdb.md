# 资源采集器插件

资源采集器插件从外部系统读出资源，按平台的资源模型返回。对账、写入、消失判定都由平台完成，插件只负责「如实、完整地列出资源」。

## 调用方式 {#call}

- 分组：`cmdb`。
- 方法：只有 `discover`。
- 请求与响应都是 JSON，类型定义在 `backend/kit/cmdbcontract/plugin.go`。
- 采集源的「提供方」填的不是内置提供方时，平台把它当作插件名，调用同名的插件。所以插件名不能与内置提供方重名。

## 清单里要声明资源类型 {#models}

采集器插件必须在清单里声明它会写入哪些资源类型（模型编码），每个插件 1 到 16 个：

```go
var manifest = contract.Manifest{
	Bundle:  "demo_pack",
	Group:   contract.GroupCMDB,
	Version: version,
	Plugins: []contract.ManifestPlugin{
		{Name: "demo_hosts", Title: "示例主机", Models: []string{cmdbcontract.ModelCloudHost}},
	},
}
```

这个声明有两个作用：

- 采集结果里出现声明之外的资源类型时，整次采集失败。
- 平台据此决定消失判定的范围：声明了但这次没采到的类型，也会判断其中的资源是否已经消失。

模型编码可以在 [模型管理](/cmdb/model) 里查到。

## 请求 {#request}

```json
{
  "source_id": "采集源标识",
  "source_name": "采集源名称",
  "env": "prod",
  "config": { "endpoint": "https://api.example.com", "page_size": 100 },
  "credential": "凭据明文",
  "cursor": ""
}
```

| 字段         | 说明                                                                    |
| ------------ | ----------------------------------------------------------------------- |
| `env`        | 采集源配置的缺省环境标识，可空                                          |
| `config`     | 采集源表单里「插件配置」填的 JSON 对象，结构由插件自己定义，不超过 64KB |
| `credential` | 凭据明文，只在这一次调用里出现。格式由插件自己约定并写进插件的说明      |
| `cursor`     | 上一页返回的 `next_cursor`；第一页为空                                  |

## 响应 {#response}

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
          "type": "关系类型编码",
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

| 字段          | 说明                                                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `model_code`  | 资源类型编码，必须在清单声明的范围内                                                                                             |
| `external_id` | 外部系统里的唯一标识，同一个采集源内必须稳定不变。1 到 128 个字符，首尾不能有空格                                                |
| `name`        | 展示名，至多 128 个字符                                                                                                          |
| `attrs`       | 属性，键是模型的字段编码。模型没有定义的键会被丢弃。至多 256 个                                                                  |
| `relations`   | 与同一次采集里其他资源的关系，至多 64 条。`type`、`peer_model`、`peer_external_id` 必填，`direction` 取 `outgoing` 或 `incoming` |
| `next_cursor` | 下一页的游标；空表示采集结束。必须与本次请求的 `cursor` 不同                                                                     |

## 分页 {#paging}

- 一页至多 5000 条资源。数据量大时务必分页，响应体也有大小上限（采集器分组缺省 16MiB）。
- 平台带着上一页的 `next_cursor` 再次调用，直到它为空。游标的含义由插件自己定义，平台只原样传回。
- 任何一页失败，整次采集即失败：不进入对账，不会把没采到的资源误判为消失。

## 必须遵守的约定 {#rules}

- 幂等：进程崩溃后整次采集从头重来。采集应当是只读的。
- 完整：一次采集要列出声明范围内的全部资源。只返回一部分会让其余资源被判为消失。拿不全时应当让采集失败，而不是返回部分结果。
- 校验严格：插件的输出按不可信处理。任何一条资源的形状不合格，整次采集按失败处理，不会只写进一部分。
- 时限：采集器分组的调用超时缺省是 60 秒，针对的是一页。单页耗时长时减小页大小，或者在插件管理里调高超时。
- 凭据：不落盘，不打印请求内容。
- 报错：返回 `*plugin.Error`，凭据错误这类重试没有意义的情况不要标成可重试。

## 示例 {#example}

`backend/cmdb/examples/collector-plugin/main.go` 是一个最小的例子：它不访问外部系统，直接把采集源配置里列出的主机当作采集结果，用来演示分页游标和资源的写法。配置形如：

```json
{
  "hosts": [{ "id": "i-001", "name": "web-1", "private_ip": "10.0.0.1" }],
  "page_size": 100
}
```

## 在产品里怎么用 {#use}

插件登记后，在 [资源同步](/cmdb/sync) 新建采集源，提供方选择这个插件，填写「插件配置」和凭据。凭据加密保存，任何接口都不返回。

采集器插件只在资源管理数据面的 worker 角色下生效。
