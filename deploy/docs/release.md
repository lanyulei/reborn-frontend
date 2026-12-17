# 发布一个版本（维护者）

部署方式都围绕「发布制品」：镜像在 GitHub Container Registry，安装包 / 部署包 / Chart 在 GitHub Releases。发布由前端仓库的 `.github/workflows/release.yml` 完成，构建逻辑全在 `deploy/scripts/`，本机能用同样的命令复现。

## 版本号与标签

- 语义化版本，标签 `v<版本>`（如 `v1.2.0`，预发布 `v1.2.0-rc.1`，会标成 pre-release）。
- 两个仓库打同一个标签：core 与 cmdb、core 与前端都必须同版本发布，所以一个版本号对应两边各一个标签。
- 镜像、安装包、Chart、`deploy/VERSION` 用不带 v 的版本号。

## 步骤

```bash
# 1. 后端：打标签并推送（流水线按这个标签检出后端源码）
cd reborn-backend && git tag v1.2.0 && git push origin v1.2.0

# 2. 前端：先把 deploy/docs/upgrade.md 的「本次版本注意事项」写好，再打标签
cd reborn-frontend && git tag v1.2.0 && git push origin v1.2.0
```

推送前端标签后流水线自动跑，大约 20 到 30 分钟：

1. `images`（十四个并行任务；其中 `provision-executor` 是资源编排的执行镜像，构建时要访问 GitHub 与 registry.opentofu.org 下载 OpenTofu 与 provider，按锁文件核对校验和）：`build-images.sh -p ghcr.io/<owner>/reborn -t 1.2.0 --only <镜像> --platform linux/amd64,linux/arm64 --push --also-tag latest`。
2. `artifacts`：`build-release.sh -t 1.2.0` 打出两种架构的安装包、部署包、Chart 与 `SHA256SUMS`，`helm push` 到 `oci://ghcr.io/<owner>/charts`。
3. `release`：`gh release create v1.2.0 dist/*`，说明里带安装命令与文件清单。

手动触发（Actions 页「release」→ Run workflow）可以填版本号与后端分支，用于重跑或后端标签名不同的情况。

## 首次发布前要做的

- 两个仓库的 Actions 设置里允许工作流写 packages（缺省的 `GITHUB_TOKEN` 权限是读写时无需额外配置；若组织策略是只读，在 Settings → Actions → Workflow permissions 改为 Read and write）。
- 第一次推送后，ghcr.io 上的包缺省是私有的：到每个包（`reborn/core`、…、`charts/reborn`）的 Package settings 里改成 Public，否则用户拉不到。共 15 个包（十四个镜像加 Chart），只需做一次。
- 把包与仓库关联（Package settings → Manage Actions access / Connect repository），这样包页面能显示 README 并随仓库权限管理。

## 本机复现与自查

```bash
deploy/scripts/build-release.sh -t 1.2.0 -o /tmp/out            # 安装包 ×2、部署包、Chart、SHA256SUMS
deploy/scripts/build-images.sh -t 1.2.0 --only core,frontend   # 本机构建镜像（单平台，不推送）
```

两份源码不在一起时脚本会自动克隆缺的那份到 `deploy/.src/`（按 `REBORN_REF` 或当前标签），`REBORN_NO_FETCH=1` 关掉。

## 用户侧对应的入口

| 用户做什么 | 用到的制品 |
|---|---|
| `get.sh` 一行安装 | `reborn-deploy-<版本>.tar.gz` + 镜像 / 安装包 |
| `install.sh compose`（无源码） | 镜像 `ghcr.io/<owner>/reborn/*:<版本>` |
| `install.sh binary --version` / `agent --version` | `reborn-<版本>-linux-<arch>.tar.gz` |
| `install.sh helm` / `helm install oci://...` | 镜像 + Chart |
| fork 后自己发布 | 把 `REBORN_IMAGE_PREFIX` / `image.prefix` / `REBORN_RELEASE_BASE` 指到自己的仓库；流水线用 `github.repository_owner`，fork 里直接可用 |

## 发布后

- 在两个仓库都更新 `docs/upgrade.md` 里「本次版本注意事项」对应的内容（随下一个版本的开发继续累积）。
- 验证：在干净机器上 `curl ... get.sh | bash -s -- compose` 走一遍，以及 `helm template reborn oci://ghcr.io/<owner>/charts/reborn --version 1.2.0`。
