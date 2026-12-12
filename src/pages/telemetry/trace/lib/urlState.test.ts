import { describe, expect, it } from 'vitest';
import {
  decodeTraceQuery,
  encodeTraceQuery,
  parseDurationInput,
  parseTag,
  parseTags,
  resolveRange,
} from './urlState';

const DS = '0198a7c2-1111-7222-8333-444455556666';

describe('trace url state', () => {
  it('round-trips every condition', () => {
    const search =
      `ds=${DS}&range=60&service=checkout&operation=GET+%2Fcart&min=500ms&max=2s` +
      '&status=error&tag=http.status_code%3D500&tag=peer%3Da%3Db&limit=50&traceId=abcdef0123';
    const state = decodeTraceQuery(new URLSearchParams(search));
    expect(state).toEqual({
      datasourceId: DS,
      range: { kind: 'preset', minutes: 60 },
      service: 'checkout',
      operation: 'GET /cart',
      minDuration: { value: 500, unit: 'ms' },
      maxDuration: { value: 2, unit: 's' },
      errorsOnly: true,
      tags: [
        { key: 'http.status_code', value: '500' },
        { key: 'peer', value: 'a=b' },
      ],
      limit: 50,
      traceId: 'abcdef0123',
    });
    expect(encodeTraceQuery(state).toString()).toBe(
      new URLSearchParams(search).toString(),
    );
  });

  it('falls back to defaults on invalid values', () => {
    const state = decodeTraceQuery(
      new URLSearchParams(
        'ds=not-a-uuid&range=-5&from=20&to=10&min=fast&limit=1000&traceId=xyz&tag=bad&tag=%3Dx',
      ),
    );
    expect(state).toEqual({
      datasourceId: undefined,
      range: { kind: 'preset' },
      service: undefined,
      operation: undefined,
      minDuration: undefined,
      maxDuration: undefined,
      errorsOnly: false,
      tags: [],
      limit: 20,
      traceId: undefined,
    });
  });

  it('prefers a custom range and keeps foreign params when encoding', () => {
    const state = decodeTraceQuery(
      new URLSearchParams('range=15&from=1000&to=2000'),
    );
    expect(state.range).toEqual({ kind: 'custom', fromMs: 1000, toMs: 2000 });
    const out = encodeTraceQuery(
      state,
      new URLSearchParams('other=1&service=old'),
    );
    expect(out.toString()).toBe('other=1&from=1000&to=2000');
  });

  it('validates tags and duration inputs', () => {
    expect(parseTag('http.method=GET')).toEqual({
      key: 'http.method',
      value: 'GET',
    });
    expect(parseTag('no-equals')).toBeUndefined();
    expect(parseTag('1bad=x')).toBeUndefined();
    expect(parseTag('k=')).toBeUndefined();
    expect(parseTag(`k=${'x'.repeat(1025)}`)).toBeUndefined();
    expect(parseTags(['a=1', 'b=2', 'a=3'])).toEqual([
      { key: 'b', value: '2' },
      { key: 'a', value: '3' },
    ]);
    expect(
      parseTags(Array.from({ length: 12 }, (_, i) => `k${i}=v`)),
    ).toHaveLength(10);
    expect(parseDurationInput('1.5s')).toEqual({ value: 1.5, unit: 's' });
    expect(parseDurationInput('0ms')).toBeUndefined();
    expect(parseDurationInput('5m')).toBeUndefined();
  });

  it('resolves preset ranges against the default and the datasource cap', () => {
    const now = 10_000_000;
    expect(resolveRange({ kind: 'preset' }, 15, undefined, now)).toEqual({
      fromMs: now - 15 * 60_000,
      toMs: now,
    });
    expect(
      resolveRange({ kind: 'preset', minutes: 1440 }, 15, 60, now),
    ).toEqual({
      fromMs: now - 60 * 60_000,
      toMs: now,
    });
    expect(
      resolveRange({ kind: 'custom', fromMs: 1, toMs: 2 }, 15, 60, now),
    ).toEqual({ fromMs: 1, toMs: 2 });
  });
});
