import { describe, expect, it } from 'vitest';
import { assignServiceColors, hashString } from './colors';
import {
  durationNsOf,
  durationToMs,
  formatDuration,
  nsToMs,
  parseNs,
} from './nano';
import { axisTicks, barGeometry, niceStep } from './scale';

describe('nano', () => {
  it('converts Unix nanoseconds beyond the safe integer range without losing precision', () => {
    // 1765500000123456789 ns：直接 Number() 会丢掉低位
    expect(nsToMs('1765500000123456789')).toBe(1765500000123);
    expect(parseNs('1765500000123456789')).toBe(1765500000123456789n);
    expect(nsToMs('')).toBeUndefined();
    expect(nsToMs('-5')).toBeUndefined();
    expect(nsToMs('12abc')).toBeUndefined();
  });

  it('clamps oversized durations and treats invalid ones as zero', () => {
    expect(durationNsOf('1500000')).toBe(1_500_000);
    expect(durationNsOf('99999999999999999999')).toBe(Number.MAX_SAFE_INTEGER);
    expect(durationNsOf(undefined)).toBe(0);
  });

  it('formats durations by magnitude', () => {
    expect(formatDuration(0)).toBe('0');
    expect(formatDuration(850)).toBe('850ns');
    expect(formatDuration(12_300)).toBe('12.3µs');
    expect(formatDuration(4_560_000)).toBe('4.56ms');
    expect(formatDuration(250_000_000)).toBe('250ms');
    expect(formatDuration(1_200_000_000)).toBe('1.2s');
    expect(formatDuration(125e9)).toBe('2m 5s');
    expect(formatDuration(3780e9)).toBe('1h 3m');
  });

  it('converts duration inputs to whole milliseconds, only ever loosening the bound', () => {
    expect(durationToMs(2, 's', 'floor')).toBe(2000);
    expect(durationToMs(3000, 'us', 'floor')).toBe(3);
    expect(durationToMs(1500, 'us', 'floor')).toBe(1);
    expect(durationToMs(1500, 'us', 'ceil')).toBe(2);
    expect(durationToMs(500, 'us', 'floor')).toBeUndefined();
    expect(durationToMs(undefined, 'ms', 'ceil')).toBeUndefined();
  });
});

describe('scale', () => {
  it('picks 1 / 2 / 5 steps', () => {
    expect(niceStep(0.7)).toBe(1);
    expect(niceStep(13)).toBe(20);
    expect(niceStep(30)).toBe(50);
    expect(niceStep(600)).toBe(1000);
  });

  it('builds ticks from zero that never pass the duration', () => {
    expect(axisTicks(1000, 5)).toEqual([0, 200, 400, 600, 800, 1000]);
    expect(axisTicks(950, 5)).toEqual([0, 200, 400, 600, 800]);
    expect(axisTicks(0)).toEqual([0]);
  });

  it('keeps short and out-of-range bars visible inside the axis', () => {
    expect(barGeometry(250, 500, 1000)).toEqual({ left: 0.25, width: 0.5 });
    const tiny = barGeometry(1000, 0, 1000, 0.01);
    expect(tiny.width).toBe(0.01);
    expect(tiny.left + tiny.width).toBeLessThanOrEqual(1);
    expect(barGeometry(0, 10, 0)).toEqual({ left: 0, width: 0.002 });
  });
});

describe('colors', () => {
  it('gives every service its own slot while the palette lasts, independent of input order', () => {
    const services = [
      'gateway',
      'checkout',
      'cart',
      'payment',
      'inventory',
      'redis',
    ];
    const slots = assignServiceColors(services, 6);
    expect(new Set(slots.values()).size).toBe(6);
    expect(assignServiceColors([...services].reverse(), 6)).toEqual(slots);
    expect(hashString('checkout')).toBe(hashString('checkout'));
  });

  it('spreads the overflow evenly when there are more services than colors', () => {
    const slots = assignServiceColors(
      Array.from({ length: 9 }, (_, i) => `svc-${i}`),
      6,
    );
    const counts = new Array<number>(6).fill(0);
    for (const slot of slots.values()) counts[slot]++;
    expect(Math.max(...counts)).toBe(2);
    expect(Math.min(...counts)).toBe(1);
    expect(assignServiceColors(['a'], 0).size).toBe(0);
  });
});
