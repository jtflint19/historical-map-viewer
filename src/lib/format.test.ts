import { describe, expect, it } from 'vitest';
import { clampOpacity, formatLatLng, formatYear } from './format';

describe('clampOpacity', () => {
  it('keeps values already inside [0, 1]', () => {
    expect(clampOpacity(0)).toBe(0);
    expect(clampOpacity(0.42)).toBe(0.42);
    expect(clampOpacity(1)).toBe(1);
  });

  it('clamps out-of-range values', () => {
    expect(clampOpacity(-0.5)).toBe(0);
    expect(clampOpacity(2)).toBe(1);
  });

  it('treats NaN as fully transparent', () => {
    expect(clampOpacity(Number.NaN)).toBe(0);
  });
});

describe('formatLatLng', () => {
  it('formats northern / western coordinates (London)', () => {
    expect(formatLatLng(51.5074, -0.1278)).toBe('51.5074° N, 0.1278° W');
  });

  it('formats southern / eastern coordinates (Sydney)', () => {
    expect(formatLatLng(-33.8688, 151.2093, 2)).toBe('33.87° S, 151.21° E');
  });

  it('normalises longitudes beyond ±180', () => {
    expect(formatLatLng(0, 190, 0)).toBe('0° N, 170° W');
  });
});

describe('formatYear', () => {
  it('formats positive years as CE', () => {
    expect(formatYear(1900)).toBe('1900 CE');
  });

  it('formats non-positive years as BCE', () => {
    expect(formatYear(0)).toBe('1 BCE');
    expect(formatYear(-43)).toBe('44 BCE');
  });
});
