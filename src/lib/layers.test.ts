import { describe, expect, it } from 'vitest';
import {
  BASE_LAYERS,
  HISTORICAL_OVERLAYS,
  getBaseLayer,
  getOverlay,
  overlayYearSpan,
  overlaysForYear,
  pickOverlayForYear,
  type HistoricalOverlay,
} from './layers';

const overlay = (
  id: string,
  startYear: number,
  endYear: number,
): HistoricalOverlay => ({
  kind: 'overlay',
  id,
  name: id,
  url: `https://example.test/${id}/{z}/{x}/{y}.png`,
  attribution: 'test',
  description: 'test',
  startYear,
  endYear,
});

describe('layer registries', () => {
  it('expose real tile templates for every layer', () => {
    for (const layer of [...BASE_LAYERS, ...HISTORICAL_OVERLAYS]) {
      expect(layer.url).toMatch(/\{z\}/);
      expect(layer.url).toMatch(/\{x\}/);
      expect(layer.url).toMatch(/\{y\}/);
      expect(layer.url).toMatch(/^https:\/\//);
      expect(layer.attribution.length).toBeGreaterThan(0);
    }
  });

  it('look up layers by id', () => {
    expect(getBaseLayer('osm')?.name).toContain('OpenStreetMap');
    expect(getOverlay('ohm-world')?.kind).toBe('overlay');
    expect(getBaseLayer('does-not-exist')).toBeUndefined();
  });
});

describe('overlaysForYear', () => {
  const overlays = [
    overlay('broad', 1800, 2000),
    overlay('narrow', 1890, 1900),
    overlay('future', 2100, 2200),
  ];

  it('returns only overlays whose period contains the year', () => {
    expect(overlaysForYear(1750, overlays)).toEqual([]);
    expect(overlaysForYear(1895, overlays).map((o) => o.id)).toEqual([
      'narrow',
      'broad',
    ]);
  });

  it('orders matches from most specific to broadest', () => {
    const ids = overlaysForYear(1895, overlays).map((o) => o.id);
    expect(ids[0]).toBe('narrow');
    expect(overlayYearSpan(overlays[1])).toBeLessThan(
      overlayYearSpan(overlays[0]),
    );
  });
});

describe('pickOverlayForYear', () => {
  it('picks the most specific overlay for a year', () => {
    expect(pickOverlayForYear(1895)?.id).toBe('nls-london-25inch');
  });

  it('falls back to the world overlay for years without detailed coverage', () => {
    expect(pickOverlayForYear(1500)?.id).toBe('ohm-world');
  });

  it('returns null when no overlay covers the year', () => {
    expect(pickOverlayForYear(-5000)).toBeNull();
  });
});
