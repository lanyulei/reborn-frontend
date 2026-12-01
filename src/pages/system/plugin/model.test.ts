import { describe, expect, it } from 'vitest';
import type { PluginBundle } from '@/services/system/plugin';
import {
  auditSummary,
  buildUpdatePayload,
  discoveryAction,
  discoveryCoverage,
  discoverySignature,
  hostProblems,
  instanceSummary,
  pendingDiscoveries,
  toFormValues,
} from './model';

const bundle: PluginBundle = {
  id: '1',
  group: 'cmdb',
  name: 'p',
  version: '1',
  fileName: 'f',
  sha256: 'a'.repeat(64),
  enabled: true,
  revision: '3',
  restartSeq: '0',
  remark: ' 备注 ',
  limits: {
    memoryMb: '128',
    cpus: 0.5,
    pids: 0,
    callTimeoutMs: '0',
    idleTimeoutS: '300',
  },
};

describe('plugin model', () => {
  it('round-trips limits through the form without changing them', () => {
    const values = toFormValues(bundle);
    expect(values.memoryMb).toBe(128);
    expect(values.pids).toBeUndefined();
    expect(values.callTimeoutMs).toBeUndefined();
    expect(buildUpdatePayload(values)).toEqual({
      limits: { memoryMb: 128, cpus: 0.5, idleTimeoutS: 300 },
      remark: '备注',
    });
    expect(
      buildUpdatePayload(
        toFormValues({ ...bundle, limits: undefined, remark: '' }),
      ),
    ).toEqual({ limits: {}, remark: '' });
  });

  it('summarises instances and discovery coverage from int64 strings', () => {
    expect(
      instanceSummary({ instanceTotal: '3', instanceFailed: '1' }),
    ).toEqual({ total: 3, failed: 1 });
    expect(
      discoveryCoverage({ instanceIds: ['a', 'b'], hostTotal: '3' }),
    ).toEqual({ have: 2, total: 3, full: false });
    expect(discoveryCoverage({ instanceIds: ['a'], hostTotal: '1' }).full).toBe(
      true,
    );
    // 心跳还没到：总数不小于已有数
    expect(
      discoveryCoverage({ instanceIds: ['a', 'b'], hostTotal: '0' }),
    ).toEqual({ have: 2, total: 2, full: true });
    expect(discoveryCoverage({}).full).toBe(false);
  });

  it('classifies signatures and pending discoveries', () => {
    expect(discoverySignature({ signed: true, signatureVerified: true })).toBe(
      'verified',
    );
    expect(discoverySignature({ signed: true })).toBe('unverified');
    expect(discoverySignature({})).toBe('none');
    expect(
      pendingDiscoveries([
        {
          group: 'cmdb',
          fileName: 'a',
          sha256: '',
          status: 'PLUGIN_DISCOVERY_STATUS_NEW',
        },
        {
          group: 'cmdb',
          fileName: 'b',
          sha256: '',
          status: 'PLUGIN_DISCOVERY_STATUS_UPGRADE',
        },
        {
          group: 'cmdb',
          fileName: 'c',
          sha256: '',
          status: 'PLUGIN_DISCOVERY_STATUS_REGISTERED',
        },
        {
          group: 'cmdb',
          fileName: 'e',
          sha256: '',
          status: 'PLUGIN_DISCOVERY_STATUS_PREVIOUS',
        },
        {
          group: 'cmdb',
          fileName: 'd',
          sha256: '',
          status: 'PLUGIN_DISCOVERY_STATUS_INVALID',
        },
      ]),
    ).toBe(2);
    expect(pendingDiscoveries(undefined)).toBe(0);
    expect(
      discoveryAction({ status: 'PLUGIN_DISCOVERY_STATUS_PREVIOUS' }),
    ).toBe('rollback');
    expect(discoveryAction({ status: 'PLUGIN_DISCOVERY_STATUS_NEW' })).toBe(
      'register',
    );
    expect(
      discoveryAction({ status: 'PLUGIN_DISCOVERY_STATUS_REGISTERED' }),
    ).toBeUndefined();
    expect(
      discoveryAction({ status: 'PLUGIN_DISCOVERY_STATUS_INVALID' }),
    ).toBeUndefined();
  });

  it('lists live hosts that miss the security baseline', () => {
    expect(
      hostProblems([
        {
          instanceId: 'b',
          group: 'cmdb',
          isolation: 'watchdog',
          signatureRequired: true,
        },
        {
          instanceId: 'a',
          group: 'cmdb',
          isolation: 'cgroup',
          signatureRequired: false,
          conflict: true,
        },
        {
          instanceId: 'ok',
          group: 'cmdb',
          isolation: 'cgroup',
          signatureRequired: true,
        },
        { instanceId: 'gone', group: 'cmdb', stale: true, conflict: true },
      ]),
    ).toEqual({ conflict: ['a'], unsigned: ['a'], noCgroup: ['b'] });
    expect(hostProblems(undefined)).toEqual({
      conflict: [],
      unsigned: [],
      noCgroup: [],
    });
  });

  it('summarises audit details', () => {
    const base = {
      id: '1',
      bundleId: '1',
      group: 'cmdb' as const,
      bundleName: 'p',
    };
    expect(
      auditSummary({
        ...base,
        action: 'upgrade',
        detail: { from_version: '1.0', version: '1.1' },
      }),
    ).toBe('1.0 → 1.1');
    expect(
      auditSummary({ ...base, action: 'create', detail: { version: '1.0' } }),
    ).toBe('1.0');
    expect(
      auditSummary({
        ...base,
        action: 'update',
        detail: { changed: ['limits', 'remark', 3] },
      }),
    ).toBe('limits、remark');
    expect(auditSummary({ ...base, action: 'restart' })).toBe('');
    expect(
      auditSummary({ ...base, action: 'upgrade', detail: { version: 7 } }),
    ).toBe('? → ?');
  });
});
