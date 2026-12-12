/** 日志检索页纯函数的单测：地址编解码往返、过滤条件合并、导出格式、直方图换算、时间范围。 */
import { describe, expect, it } from 'vitest';
import type { LogRow } from '@/services/telemetry/typings';
import { csvCell, rowsToCsv, rowToNdjson } from './exportFormat';
import { applyValueFilter, sanitizeFilter } from './filters';
import { brushToRange, buildHistogram, niceMax } from './histogram';
import {
  EMPTY_QUERY,
  fromSavedPayload,
  type LogQueryState,
  parseLogQuery,
  toSavedPayload,
  writeLogQuery,
} from './queryState';
import { resolveLogQuery } from './request';
import { splitByKeyword, tsNsToIso } from './rows';
import { exceedsMaxRange, presetOptions, resolveRange } from './timeRange';

const DS = '0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b';

describe('queryState', () => {
  const state: LogQueryState = {
    datasourceId: DS,
    range: {
      kind: 'absolute',
      fromMs: 1_700_000_000_000,
      toMs: 1_700_000_600_000,
    },
    mode: 'native',
    filters: [
      { field: 'level', op: 'in', values: ['error', 'a,b "c"&d=e'] },
      { field: 'k8s.pod/name', op: 'exists' },
      { field: 'message', op: 'not_contains', values: ['超时 %'] },
    ],
    keyword: 'timeout & 重试',
    native: '{app="api"} |= "x"',
    view: 'raw',
    columns: ['service', 'http.status'],
  };

  it('地址编解码往返后状态不变', () => {
    const search = writeLogQuery(state).toString();
    expect(parseLogQuery(search)).toEqual(state);
    // 相对范围
    const relative: LogQueryState = {
      ...EMPTY_QUERY,
      datasourceId: DS,
      range: { kind: 'relative', minutes: 60 },
    };
    expect(parseLogQuery(writeLogQuery(relative))).toEqual(relative);
  });

  it('保留不属于本页的参数，去掉跳转的 ctx.*', () => {
    const prev = new URLSearchParams('tab=x&ctx.pod=p1&kw=old&f=bad');
    const next = writeLogQuery({ ...EMPTY_QUERY, keyword: 'new' }, prev);
    expect(next.get('tab')).toBe('x');
    expect(next.get('ctx.pod')).toBeNull();
    expect(next.get('kw')).toBe('new');
    expect(next.getAll('f')).toEqual([]);
  });

  it('非法的取值被丢弃而不是报错', () => {
    const parsed = parseLogQuery(
      'ds=nope&range=0&from=5&to=3&mode=x&f=%7B&f=["a b","eq","1"]&f=["level","eq"]&cols=ok,bad name&view=zzz',
    );
    expect(parsed).toEqual({ ...EMPTY_QUERY, columns: ['ok'] });
  });

  it('保存的查询往返（数字经 Struct 变成浮点也能还原）', () => {
    const payload = JSON.parse(JSON.stringify(toSavedPayload(state)));
    const { datasourceId: _ds, ...rest } = state;
    expect(fromSavedPayload(payload)).toEqual(rest);
    expect(fromSavedPayload(undefined)).toEqual({
      ...EMPTY_QUERY,
      range: undefined,
    });
  });
});

describe('filters', () => {
  it('规整：裁剪取值个数、丢弃不完整的条件', () => {
    expect(
      sanitizeFilter({ field: 'level', op: 'eq', values: ['a', 'b'] }),
    ).toEqual({ field: 'level', op: 'eq', values: ['a'] });
    expect(
      sanitizeFilter({ field: 'level', op: 'exists', values: ['a'] }),
    ).toEqual({ field: 'level', op: 'exists' });
    expect(sanitizeFilter({ field: 'level', op: 'in', values: [] })).toBe(
      undefined,
    );
    expect(sanitizeFilter({ field: '1bad', op: 'eq', values: ['a'] })).toBe(
      undefined,
    );
  });

  it('加入过滤：同字段并成多值，重复的不再加', () => {
    const first = applyValueFilter([], 'level', 'error', 'include');
    expect(first.filters).toEqual([
      { field: 'level', op: 'eq', values: ['error'] },
    ]);
    const second = applyValueFilter(first.filters, 'level', 'warn', 'include');
    expect(second.filters).toEqual([
      { field: 'level', op: 'in', values: ['error', 'warn'] },
    ]);
    expect(
      applyValueFilter(second.filters, 'level', 'warn', 'include').result,
    ).toBe('exists');
  });

  it('排除：从同字段的「属于」里拿掉该值，空了整行删除', () => {
    const base = [
      { field: 'level', op: 'in' as const, values: ['error', 'warn'] },
      { field: 'pod', op: 'eq' as const, values: ['p1'] },
    ];
    const one = applyValueFilter(base, 'level', 'warn', 'exclude');
    expect(one.filters).toEqual([
      { field: 'level', op: 'eq', values: ['error'] },
      { field: 'pod', op: 'eq', values: ['p1'] },
      { field: 'level', op: 'ne', values: ['warn'] },
    ]);
    const two = applyValueFilter(base, 'pod', 'p1', 'exclude');
    expect(two.filters).toEqual([
      base[0],
      { field: 'pod', op: 'ne', values: ['p1'] },
    ]);
  });

  it('条件数到上限时不改动', () => {
    const full = Array.from({ length: 20 }, (_, i) => ({
      field: `f${i}`,
      op: 'eq' as const,
      values: ['x'],
    }));
    const out = applyValueFilter(full, 'extra', 'v', 'include');
    expect(out.result).toBe('limit');
    expect(out.filters).toEqual(full);
  });
});

describe('exportFormat', () => {
  const row: LogRow = {
    id: '1',
    tsNs: '1700000000123456789',
    level: 'error',
    message: 'a,"b"\nc',
    std: { service: 'api', level: 'error' },
    fields: { 'http.status': '500', service: 'raw' },
  };

  it('CSV 单元格转义', () => {
    expect(csvCell('plain')).toBe('plain');
    expect(csvCell('a,b')).toBe('"a,b"');
    expect(csvCell('say "hi"')).toBe('"say ""hi"""');
    expect(csvCell('line1\nline2')).toBe('"line1\nline2"');
    expect(csvCell(undefined)).toBe('');
    // 公式开头的内容加单引号，不让表格软件执行
    expect(csvCell('=1+1')).toBe("'=1+1");
    expect(csvCell('-cmd,x')).toBe('"\'-cmd,x"');
  });

  it('CSV：列 = 固定列 + 标准字段 + 其余字段，重名的加前缀', () => {
    const lines = rowsToCsv([row]).replace('\uFEFF', '').split('\r\n');
    expect(lines[0]).toBe(
      'time,level,message,service,http.status,fields.service',
    );
    expect(lines[1]).toBe(
      '2023-11-14T22:13:20.123456789Z,error,"a,""b""\nc",api,500,raw',
    );
  });

  it('NDJSON 一行一个对象，时间保留到纳秒', () => {
    const parsed = JSON.parse(rowToNdjson(row));
    expect(parsed.time).toBe('2023-11-14T22:13:20.123456789Z');
    expect(parsed.fields['http.status']).toBe('500');
    expect(rowToNdjson(row)).not.toContain('\n');
    expect(tsNsToIso('abc')).toBe('abc');
  });
});

describe('histogram', () => {
  it('按色调堆叠，没有级别的行算进其它', () => {
    const model = buildHistogram(
      {
        intervalMs: '60000',
        buckets: [
          { tsMs: '120000', total: '10', byLevel: { ERROR: '3', warn: '2' } },
          { tsMs: '0', total: '1' },
        ],
      },
      0,
      300_000,
    );
    expect(model?.bars.map((bar) => bar.ts)).toEqual([0, 120_000]);
    expect(model?.bars[1].tones).toEqual({
      error: 3,
      warn: 2,
      info: 0,
      debug: 0,
      other: 5,
    });
    expect(model?.max).toBe(10);
    expect(model?.domain).toEqual([0, 300_000]);
    expect(buildHistogram({ intervalMs: '60000' }, 0, 1)).toBeUndefined();
  });

  it('纵轴上限取整、框选换成对齐到桶的时间范围', () => {
    expect(niceMax(1)).toBe(1);
    expect(niceMax(37)).toBe(50);
    expect(niceMax(1200)).toBe(2000);
    const model = {
      bars: [{ ts: 0 }] as never,
      domain: [0, 600_000] as [number, number],
      intervalMs: 60_000,
    };
    expect(brushToRange(100, 250, model, 600)).toEqual({
      fromMs: 60_000,
      toMs: 300_000,
    });
    // 当成点击
    expect(brushToRange(100, 102, model, 600)).toBeUndefined();
  });
});

describe('timeRange 与请求', () => {
  it('相对范围以提交时刻为终点；超限判断', () => {
    expect(resolveRange({ kind: 'relative', minutes: 15 }, 1_000_000)).toEqual({
      fromMs: 100_000,
      toMs: 1_000_000,
    });
    expect(exceedsMaxRange({ kind: 'relative', minutes: 61 }, 1)).toBe(true);
    expect(exceedsMaxRange({ kind: 'relative', minutes: 60 }, 1)).toBe(false);
    expect(
      presetOptions(1, [20, undefined])
        .filter((option) => !option.disabled)
        .map((option) => option.minutes),
    ).toEqual([5, 15, 20, 30, 60]);
  });

  it('原生查询只在有权限且数据源支持时生效；超限时不发请求', () => {
    const byId = new Map([
      [
        DS,
        {
          id: DS,
          name: 'es',
          kind: 'elasticsearch' as const,
          capabilities: { native: true },
          limits: { maxRangeHours: 1 },
        },
      ],
    ]);
    const state: LogQueryState = {
      ...EMPTY_QUERY,
      mode: 'native',
      native: 'level:error',
      filters: [{ field: 'level', op: 'eq', values: ['x'] }],
    };
    const context = { byId, fallbackId: DS, nowMs: 10_000_000 };
    const allowed = resolveLogQuery(state, { ...context, canNative: true });
    expect(allowed.mode).toBe('native');
    expect(allowed.base).toEqual({
      datasourceId: DS,
      fromMs: 10_000_000 - 15 * 60_000,
      toMs: 10_000_000,
      native: 'level:error',
    });
    const denied = resolveLogQuery(state, { ...context, canNative: false });
    expect(denied.mode).toBe('builder');
    expect(denied.base?.native).toBeUndefined();
    expect(denied.base?.filters).toEqual(state.filters);
    const tooLarge = resolveLogQuery(
      { ...state, range: { kind: 'relative', minutes: 120 } },
      { ...context, canNative: true },
    );
    expect(tooLarge.rangeTooLarge).toBe(true);
    expect(tooLarge.base).toBeUndefined();
    const missing = resolveLogQuery(
      { ...state, datasourceId: '0190a1b2-c3d4-7e5f-8a9b-000000000000' },
      { ...context, canNative: true },
    );
    expect(missing.datasourceMissing).toBe(true);
    expect(missing.base).toBeUndefined();
  });
});

describe('rows', () => {
  it('关键字切分不区分大小写，其余文本原样保留', () => {
    expect(splitByKeyword('Error: <b>error</b>', 'error')).toEqual([
      { text: 'Error', hit: true },
      { text: ': <b>', hit: false },
      { text: 'error', hit: true },
      { text: '</b>', hit: false },
    ]);
    expect(splitByKeyword('abc', '')).toEqual([{ text: 'abc', hit: false }]);
  });
});
