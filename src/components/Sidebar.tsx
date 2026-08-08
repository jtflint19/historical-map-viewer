import type { BaseLayer, HistoricalOverlay } from '../lib/layers';
import { formatYear } from '../lib/format';

interface SidebarProps {
  baseLayers: BaseLayer[];
  activeBaseId: string;
  onSelectBase: (id: string) => void;

  overlays: HistoricalOverlay[];
  activeOverlayId: string | null;
  onSelectOverlay: (id: string | null) => void;

  opacity: number;
  onOpacityChange: (value: number) => void;

  year: number;
  minYear: number;
  maxYear: number;
  onYearChange: (year: number) => void;

  onJumpToCoverage: () => void;
  hasCoverage: boolean;
}

export function Sidebar(props: SidebarProps) {
  const {
    baseLayers,
    activeBaseId,
    onSelectBase,
    overlays,
    activeOverlayId,
    onSelectOverlay,
    opacity,
    onOpacityChange,
    year,
    minYear,
    maxYear,
    onYearChange,
    onJumpToCoverage,
    hasCoverage,
  } = props;

  return (
    <aside className="sidebar">
      <header className="sidebar__header">
        <h1>Historical Map Viewer</h1>
        <p className="sidebar__tagline">
          Travel through time with georeferenced historical maps overlaid on a
          modern base map.
        </p>
      </header>

      <section className="panel">
        <h2 className="panel__title">Timeline</h2>
        <div className="year-display">{formatYear(year)}</div>
        <input
          type="range"
          min={minYear}
          max={maxYear}
          step={1}
          value={year}
          aria-label="Year"
          onChange={(event) => onYearChange(Number(event.target.value))}
        />
        <div className="range-bounds">
          <span>{formatYear(minYear)}</span>
          <span>{formatYear(maxYear)}</span>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel__title">Historical overlay</h2>
        <ul className="layer-list">
          <li>
            <button
              type="button"
              className={`layer-list__item${activeOverlayId === null ? ' is-active' : ''}`}
              onClick={() => onSelectOverlay(null)}
            >
              <span className="layer-list__name">None (base map only)</span>
            </button>
          </li>
          {overlays.map((overlay) => (
            <li key={overlay.id}>
              <button
                type="button"
                className={`layer-list__item${activeOverlayId === overlay.id ? ' is-active' : ''}`}
                onClick={() => onSelectOverlay(overlay.id)}
              >
                <span className="layer-list__name">{overlay.name}</span>
                <span className="layer-list__meta">
                  {formatYear(overlay.startYear)} – {formatYear(overlay.endYear)}
                </span>
                <span className="layer-list__desc">{overlay.description}</span>
              </button>
            </li>
          ))}
        </ul>

        {activeOverlayId !== null && (
          <div className="opacity-control">
            <label htmlFor="opacity">Overlay opacity</label>
            <input
              id="opacity"
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(opacity * 100)}
              onChange={(event) =>
                onOpacityChange(Number(event.target.value) / 100)
              }
            />
            <span className="opacity-control__value">
              {Math.round(opacity * 100)}%
            </span>
          </div>
        )}

        {hasCoverage && (
          <button
            type="button"
            className="button"
            onClick={onJumpToCoverage}
          >
            Jump to coverage area
          </button>
        )}
      </section>

      <section className="panel">
        <h2 className="panel__title">Base map</h2>
        <div className="radio-group">
          {baseLayers.map((layer) => (
            <label key={layer.id} className="radio">
              <input
                type="radio"
                name="base-layer"
                value={layer.id}
                checked={activeBaseId === layer.id}
                onChange={() => onSelectBase(layer.id)}
              />
              <span>{layer.name}</span>
            </label>
          ))}
        </div>
      </section>

      <footer className="sidebar__footer">
        Data: OpenStreetMap, OpenHistoricalMap &amp; National Library of Scotland.
      </footer>
    </aside>
  );
}
