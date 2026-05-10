const VIIRS_TILE_URL =
  "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8";

function latLonToTileCoords(lat: number, lon: number, zoom: number) {
  const n = Math.pow(2, zoom);
  const tileX = Math.floor(((lon + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const tileY = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  const fracX = ((lon + 180) / 360) * n - tileX;
  const fracY =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n - tileY;
  return { tileX, tileY, fracX, fracY };
}

// Maps raw VIIRS Black Marble luminance (0–255) to Bortle scale.
// Thresholds derived from the power-boost curve (pow(lum/255, 0.30)) used in
// LightPollutionHeatmap, mapping boosted positions back to raw pixel values.
function luminanceToBortle(lum: number): number {
  if (lum <   1) return 1;
  if (lum <   4) return 2;
  if (lum <  11) return 3;
  if (lum <  26) return 4;
  if (lum <  56) return 5;
  if (lum < 101) return 6;
  if (lum < 151) return 7;
  if (lum < 201) return 8;
  return 9;
}

/**
 * Samples a pixel from the NASA VIIRS Black Marble composite tile to derive
 * an accurate Bortle class (1–9) for the given coordinates.
 * Falls back to 5 on any network or canvas error.
 */
export async function fetchBortleScale(lat: number, lon: number): Promise<number> {
  const zoom = 8;
  const { tileX, tileY, fracX, fracY } = latLonToTileCoords(lat, lon, zoom);

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      try {
        const size = img.width || 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) { resolve(5); return; }
        ctx.drawImage(img, 0, 0);

        const px = Math.min(Math.floor(fracX * size), size - 1);
        const py = Math.min(Math.floor(fracY * size), size - 1);
        const pixel = ctx.getImageData(px, py, 1, 1).data;
        const lum = 0.299 * pixel[0] + 0.587 * pixel[1] + 0.114 * pixel[2];
        resolve(luminanceToBortle(lum));
      } catch {
        resolve(5);
      }
    };

    img.onerror = () => resolve(5);
    img.src = `${VIIRS_TILE_URL}/${zoom}/${tileY}/${tileX}.png`;
  });
}

// ── Shared last-search sync ──────────────────────────────────────────────────

export const LAST_SEARCH_KEY = "ah:lastSearch";

export interface LastSearch {
  query: string;
  lat: number;
  lon: number;
}

export function saveLastSearch(s: LastSearch): void {
  try { localStorage.setItem(LAST_SEARCH_KEY, JSON.stringify(s)); } catch { /* noop */ }
}

export function loadLastSearch(): LastSearch | null {
  try {
    const raw = localStorage.getItem(LAST_SEARCH_KEY);
    return raw ? (JSON.parse(raw) as LastSearch) : null;
  } catch { return null; }
}
