import { MapContainer, TileLayer } from 'react-leaflet';
import type { BaseLayer, HistoricalOverlay } from '../lib/layers';
import { CoordinateReadout } from './CoordinateReadout';
import { MapController, type FlyTarget } from './MapController';

interface MapViewProps {
  baseLayer: BaseLayer;
  overlay: HistoricalOverlay | null;
  overlayOpacity: number;
  flyTarget: FlyTarget | null;
}

const INITIAL_CENTER: [number, number] = [51.5074, -0.1278]; // London
const INITIAL_ZOOM = 6;

export function MapView({
  baseLayer,
  overlay,
  overlayOpacity,
  flyTarget,
}: MapViewProps) {
  return (
    <MapContainer
      className="map"
      center={INITIAL_CENTER}
      zoom={INITIAL_ZOOM}
      minZoom={2}
      maxZoom={18}
      worldCopyJump
    >
      {/* Base layer swaps when its id changes thanks to the key. */}
      <TileLayer
        key={baseLayer.id}
        url={baseLayer.url}
        attribution={baseLayer.attribution}
        minZoom={baseLayer.minZoom}
        maxZoom={baseLayer.maxZoom}
        tileSize={baseLayer.tileSize ?? 256}
      />

      {overlay && (
        <TileLayer
          key={overlay.id}
          url={overlay.url}
          attribution={overlay.attribution}
          minZoom={overlay.minZoom}
          maxZoom={overlay.maxZoom}
          tileSize={overlay.tileSize ?? 256}
          opacity={overlayOpacity}
          zIndex={400}
        />
      )}

      <MapController target={flyTarget} />
      <CoordinateReadout />
    </MapContainer>
  );
}
