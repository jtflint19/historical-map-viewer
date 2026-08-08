import { useState } from 'react';
import { useMap, useMapEvents } from 'react-leaflet';
import { formatLatLng } from '../lib/format';

/**
 * Small overlay pinned to the bottom-right of the map showing the pointer's
 * geographic position and the current zoom level.
 */
export function CoordinateReadout() {
  const map = useMap();
  const [lat, setLat] = useState(() => map.getCenter().lat);
  const [lng, setLng] = useState(() => map.getCenter().lng);
  const [zoom, setZoom] = useState(() => map.getZoom());

  useMapEvents({
    mousemove(event) {
      setLat(event.latlng.lat);
      setLng(event.latlng.lng);
    },
    zoomend() {
      setZoom(map.getZoom());
    },
    moveend() {
      const center = map.getCenter();
      setLat(center.lat);
      setLng(center.lng);
    },
  });

  return (
    <div className="coordinate-readout" role="status" aria-live="off">
      <span>{formatLatLng(lat, lng)}</span>
      <span className="coordinate-readout__zoom">z{zoom}</span>
    </div>
  );
}
