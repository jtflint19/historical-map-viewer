/**
 * Pure formatting helpers used across the viewer. Kept free of React and Leaflet
 * so they can be unit tested in isolation.
 */

/** Clamp a raster overlay opacity into the inclusive range [0, 1]. */
export function clampOpacity(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/**
 * Format a latitude/longitude pair for display, e.g. `51.5074° N, 0.1278° W`.
 * Longitudes are normalised to the [-180, 180] range so panning across the
 * antimeridian still yields sensible values.
 */
export function formatLatLng(lat: number, lng: number, precision = 4): string {
  const normalizedLng = ((((lng + 180) % 360) + 360) % 360) - 180;
  const latHemisphere = lat >= 0 ? 'N' : 'S';
  const lngHemisphere = normalizedLng >= 0 ? 'E' : 'W';
  const latStr = Math.abs(lat).toFixed(precision);
  const lngStr = Math.abs(normalizedLng).toFixed(precision);
  return `${latStr}° ${latHemisphere}, ${lngStr}° ${lngHemisphere}`;
}

/**
 * Render a year for humans. Non-positive years use the historical BCE
 * convention (astronomical year 0 maps to 1 BCE).
 */
export function formatYear(year: number): string {
  const rounded = Math.trunc(year);
  if (rounded > 0) return `${rounded} CE`;
  return `${1 - rounded} BCE`;
}
