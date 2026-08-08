/**
 * Registry of the map layers the viewer can display. Every source here is a
 * real, publicly reachable tile service (verified during environment setup):
 *
 *  - OpenStreetMap        modern reference base map
 *  - USGS Topo            modern USGS topographic base (US coverage)
 *  - OpenHistoricalMap    community map of the world throughout history
 *  - National Library of  georeferenced Ordnance Survey historical maps of
 *    Scotland (NLS)        Great Britain, c.1890s–1900s
 */

export interface GeoBounds {
  south: number;
  west: number;
  north: number;
  east: number;
}

export interface CoverageArea {
  label: string;
  bounds: GeoBounds;
}

interface TileSource {
  id: string;
  name: string;
  url: string;
  attribution: string;
  minZoom?: number;
  maxZoom?: number;
  tileSize?: number;
}

export interface BaseLayer extends TileSource {
  kind: 'base';
}

export interface HistoricalOverlay extends TileSource {
  kind: 'overlay';
  /** Inclusive first year the survey/edition is representative of. */
  startYear: number;
  /** Inclusive last year the survey/edition is representative of. */
  endYear: number;
  description: string;
  /** Recommended area to view; overlays with partial coverage jump here. */
  coverage?: CoverageArea;
}

export const BASE_LAYERS: BaseLayer[] = [
  {
    kind: 'base',
    id: 'osm',
    name: 'OpenStreetMap (modern)',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  },
  {
    kind: 'base',
    id: 'usgs-topo',
    name: 'USGS Topo (modern, US)',
    url: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}',
    attribution: 'USGS The National Map',
    maxZoom: 16,
  },
];

export const HISTORICAL_OVERLAYS: HistoricalOverlay[] = [
  {
    kind: 'overlay',
    id: 'ohm-world',
    name: 'OpenHistoricalMap (world)',
    url: 'https://static-tiles.openhistoricalmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenHistoricalMap contributors',
    minZoom: 0,
    maxZoom: 8,
    startYear: -2000,
    endYear: new Date().getFullYear(),
    description:
      'A collaborative map of the world throughout history. Best viewed at country / continent zoom levels.',
  },
  {
    kind: 'overlay',
    id: 'nls-osgb-1inch',
    name: 'OS One-Inch, 2nd ed. (GB, c.1900)',
    url: 'https://mapseries-tilesets.s3.amazonaws.com/1inch_2nd_ed/{z}/{x}/{y}.png',
    attribution: 'National Library of Scotland — Ordnance Survey One-Inch, 2nd ed.',
    minZoom: 5,
    maxZoom: 15,
    startYear: 1895,
    endYear: 1905,
    description:
      'Ordnance Survey One-Inch to the mile, 2nd edition, covering England, Wales & Scotland.',
    coverage: {
      label: 'Great Britain',
      bounds: { south: 49.9, west: -8.2, north: 60.9, east: 1.8 },
    },
  },
  {
    kind: 'overlay',
    id: 'nls-london-25inch',
    name: 'OS 25-inch London (c.1895)',
    url: 'https://mapseries-tilesets.s3.amazonaws.com/25_inch/london/{z}/{x}/{y}.png',
    attribution: 'National Library of Scotland — Ordnance Survey 25-inch, London',
    minZoom: 9,
    maxZoom: 18,
    startYear: 1893,
    endYear: 1896,
    description:
      'Highly detailed Ordnance Survey 25-inch to the mile survey of London.',
    coverage: {
      label: 'London',
      bounds: { south: 51.38, west: -0.35, north: 51.62, east: 0.12 },
    },
  },
];

export type MapLayer = BaseLayer | HistoricalOverlay;

export function getBaseLayer(id: string): BaseLayer | undefined {
  return BASE_LAYERS.find((layer) => layer.id === id);
}

export function getOverlay(id: string): HistoricalOverlay | undefined {
  return HISTORICAL_OVERLAYS.find((layer) => layer.id === id);
}

/** Width, in years, of an overlay's representative period. */
export function overlayYearSpan(overlay: HistoricalOverlay): number {
  return overlay.endYear - overlay.startYear;
}

/**
 * All historical overlays whose representative period contains `year`, ordered
 * from most specific (narrowest year span) to broadest.
 */
export function overlaysForYear(
  year: number,
  overlays: HistoricalOverlay[] = HISTORICAL_OVERLAYS,
): HistoricalOverlay[] {
  return overlays
    .filter((overlay) => year >= overlay.startYear && year <= overlay.endYear)
    .sort((a, b) => overlayYearSpan(a) - overlayYearSpan(b));
}

/**
 * Best historical overlay to show for a given year: the most specific overlay
 * covering that year, or `null` when none applies.
 */
export function pickOverlayForYear(
  year: number,
  overlays: HistoricalOverlay[] = HISTORICAL_OVERLAYS,
): HistoricalOverlay | null {
  return overlaysForYear(year, overlays)[0] ?? null;
}
