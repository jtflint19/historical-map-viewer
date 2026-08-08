# historical-map-viewer

An interactive **historical map viewer**: pan and zoom a modern base map and
overlay georeferenced historical maps, adjust their opacity, and travel through
time with a year slider.

![Overview](https://tile.openstreetmap.org/0/0/0.png)

## Features

- **Modern base maps** — OpenStreetMap and USGS Topo.
- **Historical overlays** built on real, public tile services:
  - [OpenHistoricalMap](https://www.openhistoricalmap.org/) — a collaborative
    map of the world throughout history.
  - [National Library of Scotland](https://maps.nls.uk/) — georeferenced
    Ordnance Survey maps of Great Britain (One-Inch 2nd edition ~1900, and the
    25-inch survey of London ~1895).
- **Timeline slider** that automatically selects the most relevant historical
  overlay for the chosen year and flies to its coverage area.
- **Opacity control** to blend a historical overlay against the modern map.
- **Live coordinate + zoom readout.**

## Tech stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- [Leaflet](https://leafletjs.com/) via
  [react-leaflet](https://react-leaflet.js.org/)
- [Vitest](https://vitest.dev/) + Testing Library for tests
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Getting started

Requires Node.js 22+.

```bash
npm ci        # install exact dependencies from the lockfile
npm run dev   # start the dev server at http://localhost:5173
```

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the Vite dev server (port 5173).       |
| `npm run build`     | Type-check (`tsc -b`) and build for prod.    |
| `npm run preview`   | Preview the production build (port 4173).    |
| `npm run typecheck` | Run the TypeScript compiler in check mode.   |
| `npm test`          | Run the unit and component test suite.       |
| `npm run lint`      | Lint the project with oxlint.                |

## Project structure

```
src/
  components/   React components (map view, sidebar, controls)
  lib/          Pure, unit-tested logic (layer registry, formatting)
  test/         Test setup
```

## Data & attribution

Map data © OpenStreetMap contributors, OpenHistoricalMap contributors, and the
National Library of Scotland. Historical Ordnance Survey tiles are served by the
NLS and cover Great Britain only.

## Cloud Agent environment

This repository is configured for Cursor Cloud Agents via
[`.cursor/environment.json`](.cursor/environment.json): dependencies are
installed with `npm ci`, and the dev server runs in a `dev` terminal on port
5173.
