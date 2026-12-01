/** Plugin management page (System → Plugins) */
export default {
  'enum.plugin.group.notify': 'Notification channels',
  'enum.plugin.group.cmdb': 'CMDB collectors',
  'enum.plugin.state.running': 'Running',
  'enum.plugin.state.stopped': 'Stopped',
  'enum.plugin.state.backoff': 'Backing off',
  'enum.plugin.state.quarantined': 'Quarantined',
  'enum.plugin.state.disabled': 'Disabled',
  'enum.plugin.state.failed': 'Load failed',
  'pages.system.plugin.intro':
    'Put the plugin file (with its manifest and signature) in the plugin directory of each host instance. It is discovered automatically and you confirm it under "Pending"; nothing is typed in by hand. Version and plugin details come from the manifest and are checked against the program at load time; a mismatch does not take effect.',
  'pages.system.plugin.search.placeholder': 'Bundle name / remark',
  'pages.system.plugin.edit.title': 'Edit Bundle: {name}',
  'pages.system.plugin.detail.title': 'Bundle: {name}',
  'pages.system.plugin.detail.revision': 'revision {n}',
  'pages.system.plugin.detail.signed': 'Signed',
  'pages.system.plugin.detail.unsigned': 'Unsigned',
  'pages.system.plugin.column.name': 'Bundle',
  'pages.system.plugin.column.group': 'Group',
  'pages.system.plugin.column.version': 'Version',
  'pages.system.plugin.column.items': 'Plugins',
  'pages.system.plugin.column.instances': 'Instances',
  'pages.system.plugin.column.instances.tooltip':
    'Host instances that reported within the last 2 minutes. An instance is unhealthy if loading failed, it is quarantined, or it has not caught up with the current revision.',
  'pages.system.plugin.instances.none': 'No instances',
  'pages.system.plugin.instances.ok': '{total} healthy',
  'pages.system.plugin.instances.failed': '{failed} / {total} unhealthy',
  'pages.system.plugin.action.detail': 'Details',
  'pages.system.plugin.action.enable': 'Enable',
  'pages.system.plugin.action.disable': 'Disable',
  'pages.system.plugin.action.restart': 'Restart',
  'pages.system.plugin.enable.success':
    'Enabled. Instances apply it on their next sync.',
  'pages.system.plugin.disable.title': 'Disable bundle "{name}"?',
  'pages.system.plugin.disable.description':
    'Every instance stops its process. Anything that uses these plugins (such as sync sources) fails until the bundle is enabled again.',
  'pages.system.plugin.disable.success':
    'Disabled. Instances apply it on their next sync.',
  'pages.system.plugin.restart.title': 'Restart bundle "{name}"?',
  'pages.system.plugin.restart.description':
    'Every instance starts a fresh process and switches over only once it is ready; in-flight calls are not interrupted.',
  'pages.system.plugin.restart.success':
    'Restart requested. Instances perform it on their next sync.',
  'pages.system.plugin.delete.title': 'Delete bundle "{name}"?',
  'pages.system.plugin.delete.description':
    'Every instance unloads it and stops its process. A bundle that is still referenced (for example as a sync source provider) cannot be deleted.',
  'pages.system.plugin.section.limits': 'Resource and call limits',
  'pages.system.plugin.form.fileName': 'File name',
  'pages.system.plugin.form.signature': 'Signature',
  'pages.system.plugin.form.remark': 'Remark',
  'pages.system.plugin.limit.allDefault': 'All defaults',
  'pages.system.plugin.limit.memoryMb': 'Memory (MiB)',
  'pages.system.plugin.limit.memoryMb.tooltip':
    'Memory limit of the process; exceeding it kills the process and counts as a crash. 16-65536.',
  'pages.system.plugin.limit.memoryMb.default': 'Default 256',
  'pages.system.plugin.limit.cpus': 'CPU (cores)',
  'pages.system.plugin.limit.cpus.tooltip':
    'CPU cores available; may be fractional. 0.05-64.',
  'pages.system.plugin.limit.cpus.default': 'Default 1',
  'pages.system.plugin.limit.pids': 'Processes',
  'pages.system.plugin.limit.pids.tooltip':
    'Limit on processes plus threads; only enforced when the host uses cgroup isolation. 16-4096.',
  'pages.system.plugin.limit.pids.default': 'Default 128',
  'pages.system.plugin.limit.maxConcurrency': 'Concurrent calls',
  'pages.system.plugin.limit.maxConcurrency.tooltip':
    'Maximum calls in flight; extra calls queue. 1-1024.',
  'pages.system.plugin.limit.maxConcurrency.default': 'Default 16',
  'pages.system.plugin.limit.callTimeoutMs': 'Call timeout (ms)',
  'pages.system.plugin.limit.callTimeoutMs.tooltip':
    'Maximum duration of one call; a process that keeps timing out is treated as hung. 100-600000.',
  'pages.system.plugin.limit.callTimeoutMs.default': 'Default 10000',
  'pages.system.plugin.limit.idleTimeoutS': 'Idle stop (s)',
  'pages.system.plugin.limit.idleTimeoutS.tooltip':
    'Stop the process after this long without calls; it starts again on the next call. Empty means never. Up to 86400.',
  'pages.system.plugin.limit.idleTimeoutS.default': 'Default: never',
  'pages.system.plugin.limit.maxResponseMb': 'Response limit (MiB)',
  'pages.system.plugin.limit.maxResponseMb.tooltip':
    "Maximum size of one call's response. 1-64.",
  'pages.system.plugin.limit.maxResponseMb.default': 'Default 4',
  'pages.system.plugin.instance.title': 'Instances',
  'pages.system.plugin.instance.tip':
    'Reported by each host instance and refreshed every 10 seconds; it can lag by one sync interval. Expand a row to see its error.',
  'pages.system.plugin.instance.empty':
    'No instance has reported yet. Check that the service has the plugin runtime enabled (plugin.enabled) and can reach the registry.',
  'pages.system.plugin.instance.id': 'Instance',
  'pages.system.plugin.instance.outOfSync': 'Outdated',
  'pages.system.plugin.instance.notLoaded': 'Not loaded',
  'pages.system.plugin.instance.isolation': 'Isolation',
  'pages.system.plugin.instance.memory': 'Memory',
  'pages.system.plugin.instance.starts': 'Starts',
  'pages.system.plugin.instance.reportTime': 'Reported at',
  'pages.system.plugin.instance.stale': 'Stale',
  'enum.plugin.discovery.new': 'New',
  'enum.plugin.discovery.upgrade': 'Upgrade',
  'enum.plugin.discovery.registered': 'Registered',
  'enum.plugin.discovery.invalid': 'Invalid',
  'enum.plugin.audit.create': 'Registered',
  'enum.plugin.audit.upgrade': 'Upgraded',
  'enum.plugin.audit.update': 'Updated',
  'enum.plugin.audit.enable': 'Enabled',
  'enum.plugin.audit.disable': 'Disabled',
  'enum.plugin.audit.restart': 'Restarted',
  'enum.plugin.audit.delete': 'Deleted',
  'pages.system.plugin.discovery.title': 'Pending',
  'pages.system.plugin.discovery.tip':
    'Files found in host instances\' plugin directories, refreshed every 10 seconds. A file shows up once copying has finished and it has been stable for two rounds. "Instances" is: instances that have the file / live instances.',
  'pages.system.plugin.discovery.empty':
    'Nothing discovered yet. Check that the service has the plugin runtime enabled (plugin.enabled) and that the plugin files are in its plugin directory.',
  'pages.system.plugin.discovery.file': 'File',
  'pages.system.plugin.discovery.bundle': 'Bundle / version',
  'pages.system.plugin.discovery.coverage': 'Instances',
  'pages.system.plugin.discovery.sig.verified': 'Verified',
  'pages.system.plugin.discovery.sig.unverified': 'Unverified',
  'pages.system.plugin.discovery.sig.none': 'Unsigned',
  'pages.system.plugin.discovery.register': 'Register',
  'pages.system.plugin.discovery.upgrade': 'Upgrade',
  'pages.system.plugin.discovery.register.title':
    'Register bundle "{name}" {version}?',
  'pages.system.plugin.discovery.register.description':
    'Instances load it on their next sync. Instances that require signatures only load files whose signature verifies.',
  'pages.system.plugin.discovery.register.success':
    'Registered. Instances load it on their next sync.',
  'pages.system.plugin.discovery.upgrade.title':
    'Upgrade bundle "{name}" to {version}?',
  'pages.system.plugin.discovery.upgrade.description':
    'Instances hot-swap to this file: they switch only after the new process passes verification, and keep the old version if it fails to start. The upgrade is refused if it drops a plugin that is still in use.',
  'pages.system.plugin.discovery.upgrade.success':
    'Upgraded. Instances hot-swap on their next sync.',
  'pages.system.plugin.discovery.partial':
    'Only {have} of {total} instances have this file; the others fail to load it until the file arrives (a running old version is unaffected).',
  'pages.system.plugin.host.warning':
    'Some host instances do not meet the security baseline',
  'pages.system.plugin.host.conflict':
    "Instance id conflict (several processes share one id and overwrite each other's reports; set a distinct plugin.instance_id per instance): ",
  'pages.system.plugin.host.unsigned':
    'Signatures not required (development mode; anyone who can register plugins and write to the plugin directory can run arbitrary code): ',
  'pages.system.plugin.host.noCgroup':
    'No cgroup isolation (resource limits degrade to periodic sampling): ',
  'pages.system.plugin.audit.title': 'History',
  'pages.system.plugin.audit.time': 'Time',
  'pages.system.plugin.audit.action': 'Action',
  'pages.system.plugin.audit.operator': 'Operator',
  'pages.system.plugin.audit.detail': 'Change',
  'pages.system.plugin.discovery.unverified':
    'The signature of this file is not verified (it is unsigned, or instances lack the matching public key): instances that require signatures will refuse to load it.',
  'enum.plugin.discovery.previous': 'Previous',
  'pages.system.plugin.discovery.rollback': 'Roll back',
  'pages.system.plugin.discovery.rollback.title':
    'Roll bundle "{name}" back to {version}?',
  'pages.system.plugin.discovery.rollback.description':
    'This is a file the bundle used before an upgrade. Instances hot-swap back to it: they switch only after the new process passes verification, and keep the current version if it fails to start.',
  'pages.system.plugin.discovery.rollback.success':
    'Rolled back. Instances hot-swap on their next sync.',
};
