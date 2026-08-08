import { useCallback, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import './App.css';
import { MapView } from './components/MapView';
import { Sidebar } from './components/Sidebar';
import type { FlyTarget } from './components/MapController';
import {
  BASE_LAYERS,
  HISTORICAL_OVERLAYS,
  getBaseLayer,
  getOverlay,
  pickOverlayForYear,
  type GeoBounds,
} from './lib/layers';
import { clampOpacity } from './lib/format';

const MIN_YEAR = 1850;
const MAX_YEAR = new Date().getFullYear();

function clampYear(year: number): number {
  return Math.min(MAX_YEAR, Math.max(MIN_YEAR, year));
}

function App() {
  const [baseId, setBaseId] = useState('osm');
  const [overlayId, setOverlayId] = useState<string | null>('nls-osgb-1inch');
  const [opacity, setOpacity] = useState(0.85);
  const [year, setYear] = useState(1900);
  const [flyTarget, setFlyTarget] = useState<FlyTarget | null>(null);
  const nonce = useRef(0);

  const baseLayer = getBaseLayer(baseId) ?? BASE_LAYERS[0];
  const overlay = overlayId ? (getOverlay(overlayId) ?? null) : null;

  const flyTo = useCallback((bounds: GeoBounds) => {
    nonce.current += 1;
    setFlyTarget({ bounds, nonce: nonce.current });
  }, []);

  const handleYearChange = useCallback(
    (nextYear: number) => {
      setYear(nextYear);
      const suggestion = pickOverlayForYear(nextYear);
      const suggestionId = suggestion?.id ?? null;
      if (suggestionId !== overlayId) {
        setOverlayId(suggestionId);
        if (suggestion?.coverage) flyTo(suggestion.coverage.bounds);
      }
    },
    [overlayId, flyTo],
  );

  const handleSelectOverlay = useCallback(
    (id: string | null) => {
      setOverlayId(id);
      if (!id) return;
      const selected = getOverlay(id);
      if (!selected) return;
      const midpoint = Math.round((selected.startYear + selected.endYear) / 2);
      if (midpoint >= MIN_YEAR && midpoint <= MAX_YEAR) {
        setYear(clampYear(midpoint));
      }
      if (selected.coverage) flyTo(selected.coverage.bounds);
    },
    [flyTo],
  );

  const handleJumpToCoverage = useCallback(() => {
    if (overlay?.coverage) flyTo(overlay.coverage.bounds);
  }, [overlay, flyTo]);

  return (
    <div className="app">
      <Sidebar
        baseLayers={BASE_LAYERS}
        activeBaseId={baseId}
        onSelectBase={setBaseId}
        overlays={HISTORICAL_OVERLAYS}
        activeOverlayId={overlayId}
        onSelectOverlay={handleSelectOverlay}
        opacity={opacity}
        onOpacityChange={(value) => setOpacity(clampOpacity(value))}
        year={year}
        minYear={MIN_YEAR}
        maxYear={MAX_YEAR}
        onYearChange={handleYearChange}
        onJumpToCoverage={handleJumpToCoverage}
        hasCoverage={Boolean(overlay?.coverage)}
      />
      <main className="map-wrapper">
        <MapView
          baseLayer={baseLayer}
          overlay={overlay}
          overlayOpacity={opacity}
          flyTarget={flyTarget}
        />
      </main>
    </div>
  );
}

export default App;
