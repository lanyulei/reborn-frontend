# Signing and publishing

This page explains how to publish a built bundle into an environment: key management, signing, file layout, upgrades and rollbacks.

## The pluginctl tool {#pluginctl}

The source is at `backend/kit/cmd/pluginctl`; build it with:

```bash
cd backend/kit
go build -o pluginctl ./cmd/pluginctl
```

Three subcommands:

| Command                                         | What it does                                                                                                                                                                      |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pluginctl keygen`                              | Generates an ed25519 key pair and prints the public key (`public:`) and the private key (`private:`), one line each (base64)                                                      |
| `pluginctl sign -key <private key file> <file>` | Reads `<file>` and `<file>.manifest.json`, writes `<file>.sig`, prints the digest and the signature file name                                                                     |
| `pluginctl verify [-pub <public key>] <file>`   | Checks `<file>`, `<file>.manifest.json` and `<file>.sig` with the host's rules; prints the digest, the bundle name (group) and version, the plugin names and the signature result |

Both `sign` and `verify` require the manifest file to exist and be valid, and exit with an error otherwise. The meaning of `verify`'s last line:

| Last line                         | Meaning                                                                                  |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| `signature: ok`                   | The signature verified against the public key given with `-pub`                          |
| `signature: present, not checked` | There is a signature file, but no `-pub` was given, so it was not verified               |
| `signature: none`                 | No signature file and no `-pub`. Hosts that require signatures will reject it            |
| Error: signature file not found   | `-pub` was given but there is no signature file                                          |
| Error: signature does NOT verify  | The executable or the manifest changed after signing, or the key is not the matching one |

## Key management {#keys}

- Keep the private key only in the build pipeline. The private key file can store the exact line printed by `keygen` (the `private:` prefix is accepted too).
- Fill the public key (the base64 string after `public:`) into `plugin.trusted_keys` of each host service's configuration. Several keys can be configured and any one verifying is enough, so old and new public keys can coexist during a rotation. A value that is not a valid public key fails service startup.
- Once a host has public keys configured, it loads only bundles with a valid signature.
- Every instance of the same service must be configured with the same keys: "Verified" under "Pending" requires every instance holding the file to have verified it.

> [!WARNING]
> A host that does not require signatures (the development-only `plugin.allow_unsigned`) effectively allows anyone who can register plugins and write to the plugin directory to run arbitrary code; the top of the [Plugins](/system/plugin) page warns about such instances. Do not configure production this way.

## Publishing steps {#steps}

```bash
# 1. Build; the version is injected by the build flag
go build -ldflags "-X main.version=1.2.0" -o my_pack ./path/to/plugin

# 2. Generate the manifest (generate it first; the signature must cover it)
./my_pack -plugin-meta > my_pack.manifest.json

# 3. Sign
pluginctl sign -key <private key file> my_pack

# 4. Self-check before publishing; the last line should be signature: ok
pluginctl verify -pub <public key> my_pack
```

The order matters: the signature covers both the executable and the manifest, and after signing, a change to either one requires signing again.

Without `-pub`, `verify` only checks the file and the manifest, not the signature.

The version format is free; the platform only compares whether versions differ, not which is greater. Injecting it with the build flag is recommended so every release differs.

## File layout {#layout}

Put the three files into the plugin directory of every instance of the corresponding service (`plugin.source_dir`):

```
my_pack
my_pack.manifest.json
my_pack.sig
```

- Notification channel plugins go into the notify service's plugin directory; collector plugins go into the CMDB data plane's. The two services each have their own directory.
- When the service has several instances, every instance needs the three files. When only some have them, the registration page warns, and the other instances fail to load until the files arrive.
- Write to a temporary name first and rename afterwards. Files ending in `.tmp`, `.part` or `.partial` are not scanned, and renaming within one file system is atomic, so the host never reads a half-written file.
- The host reports a file only after two consecutive scans see its size and modification time unchanged. The scan interval is 10 seconds by default. The manifest and signature files are small and are re-read every round; after changing them you do not need to touch the executable.
- Only plain files directly in the plugin directory are scanned: subdirectories and symlinks are not, empty files and files over 1GiB are not, and file names must follow the [naming rules](plugin-protocol.md#naming). One directory reports at most 256 files per round.
- The plugin directory should be writable only by the publishing account; the host service needs read access only.

At load time the host copies the executable into its own private directory and runs only that copy after verifying its digest and signature, so verification and execution target the same content.

## Registration {#register}

Once the files are in place, confirm the registration under "Pending" in [Plugins](/system/plugin). The version and plugin details come from the manifest; nothing is typed in by hand. A newly registered bundle is enabled by default with default limits. The steps and the cases where registration can be refused are in [Installing and managing plugins](plugin-manage.md#register).

## Upgrade {#upgrade}

1. Change the version number, then rebuild, regenerate the manifest and sign.
2. Put the three new files into every instance's plugin directory. The file names may match the old version (overwrite) or not.
3. Under "Pending" the file shows "Upgrade" and the "Bundle / version" column reads "old version → new version". Click "Upgrade" and confirm.

An upgrade is a hot swap: the host switches only after the new process completes its handshake and passes verification; the old process finishes in-flight calls and then exits. When the new one fails to start, the old version keeps running, the instance is marked "Outdated" in the details, and expanding the row shows the error. An upgrade replaces only the version, the files, the signature and the plugin list; the remark, the limits and the enabled state are unchanged.

Restrictions:

- An upgrade must change the version number. A file with the same version but different content is judged "Invalid".
- When the new version drops a plugin that is still referenced by the business (for example a channel or sync source still using it), the upgrade is refused.
- A plugin name added in the new version must not already belong to another bundle and must not be a reserved name of the group.
- A registered bundle that carries a signature cannot be upgraded to a file without one: provide the signature file first.
- An upgrade can proceed when only some instances have the new file, but the confirmation dialog warns: the other instances fail to load until the file arrives and keep running the old version.
- A disabled bundle can be upgraded, but instances load the new version only when it is enabled again.

> [!WARNING]
> When overwriting files with the same names, the old version's files are already gone before you click "Upgrade". A host instance restarting during that window cannot load the registered old version (digest mismatch) until the upgrade completes. Publish under new file names when availability matters.

## Rollback {#rollback}

When the files used before an upgrade are still in the plugin directory, they show as "Previous" under "Pending" and can be rolled back to. A rollback is the same kind of hot swap with the same restrictions as an upgrade, and is recorded as an "Upgrade" in the history.

So publishing an upgrade under new file names rather than over the old files keeps the rollback option open. Once the old files have been overwritten, the only way back is to put the old version's three files into the directory again and roll back.

## Removal {#remove}

1. Change or delete the channels or sync sources that reference these plugins.
2. "Delete" under "More" in the bundle list. Instances unload it and stop its processes on their next sync.
3. Delete the three files from every instance's plugin directory; otherwise the bundle reappears as a "Pending" file.

To keep it from running only temporarily, use "Disable", see [Installing and managing plugins](plugin-manage.md#bundles).
