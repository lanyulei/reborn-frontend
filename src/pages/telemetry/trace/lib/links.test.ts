import { describe, expect, it } from 'vitest';
import { safeExternalUrl } from '@/features/telemetry/util';
import { spanLogContext, spanLogWindow } from './links';

describe('span → log link', () => {
  const span = {
    spanId: 'a',
    service: 'checkout',
    startNs: '1765500000123456789',
    durationNs: '2500000',
    resource: {
      'k8s.cluster.name': 'prod-1',
      'k8s.namespace.name': 'shop',
      pod: 'checkout-7d9f',
      'host.name': 'node-3',
      'telemetry.sdk.language': 'go',
    },
  };

  it('maps resource attributes to the standard context keys', () => {
    expect(spanLogContext(span, 'abc123')).toEqual({
      trace_id: 'abc123',
      service: 'checkout',
      cluster: 'prod-1',
      namespace: 'shop',
      pod: 'checkout-7d9f',
      host: 'node-3',
    });
    expect(spanLogContext({ spanId: 'b' }, 'abc123')).toEqual({
      trace_id: 'abc123',
    });
  });

  it('pads the span window on both sides', () => {
    expect(spanLogWindow(span, 1000)).toEqual({
      from: 1765500000123 - 1000,
      to: 1765500000123 + 3 + 1 + 1000,
    });
    expect(spanLogWindow({ spanId: 'b' })).toBeUndefined();
  });
});

describe('safeExternalUrl', () => {
  it('accepts only absolute http(s) urls', () => {
    expect(safeExternalUrl('https://grafana.example.com/explore?x=1')).toBe(
      'https://grafana.example.com/explore?x=1',
    );
    expect(safeExternalUrl('http://jaeger.local/trace/abc')).toBe(
      'http://jaeger.local/trace/abc',
    );
    expect(safeExternalUrl('javascript:alert(1)')).toBeUndefined();
    expect(safeExternalUrl('data:text/html,x')).toBeUndefined();
    expect(safeExternalUrl('/telemetry/log')).toBeUndefined();
    expect(safeExternalUrl('')).toBeUndefined();
  });
});
