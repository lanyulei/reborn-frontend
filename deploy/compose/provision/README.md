# 资源编排执行引擎的 TLS 证书

打开了 `provision` profile 时，这个目录被只读挂进执行引擎容器（`/etc/reborn/provision`）。缺省是空的：引擎的
8101 端口以明文监听，只发布在宿主机的回环地址上，给装在同一台机器上的执行节点用。

执行节点在别的机器上、并且中间不是可信网络时，在这里放一对证书与私钥（PEM，文件名随意），并在 `compose/.env` 里写：

```
REBORN_SERVER_RUNNER_CERT_FILE=/etc/reborn/provision/cert.pem
REBORN_SERVER_RUNNER_KEY_FILE=/etc/reborn/provision/key.pem
REBORN_PROVISION_RUNNER_BIND=<节点能访问到的本机地址>
```

然后重跑 `scripts/compose-upgrade.sh`。证书里的名称（或 SAN）要能对上执行节点的 `--engine-url` 里填写的主机名。读取私钥的是容器里的运行用户
（uid 10001），把两个文件的属主改成它：`chown 10001:10001 cert.pem key.pem && chmod 400 key.pem`。
证书与私钥不要提交进仓库（`.gitignore` 已经排除了这个目录下的 `*.pem` / `*.key`）。

完整的步骤见 [../docs/components.md](../docs/components.md) 第 9 节。
