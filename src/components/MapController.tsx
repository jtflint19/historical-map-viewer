import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import type { GeoBounds } from '../lib/layers';

export interface FlyTarget {
  bounds: GeoBounds;
  /** Bumped by the caller each time a fly should be (re)triggered. */
  nonce: number;
}

/**
 * Imperatively drives the Leaflet map from React state. Whenever `target`
 * changes it fits the map to the requested bounds.
 */
export function MapController({ target }: { target: FlyTarget | null }) {
  const map = useMap();

  useEffect(() => {
    if (!target) return;
    const { south, west, north, east } = target.bounds;
    map.flyToBounds(
      [
        [south, west],
        [north, east],
      ],
      { padding: [24, 24], duration: 0.75 },
    );
  }, [map, target?.nonce, target]);

  return null;
}
