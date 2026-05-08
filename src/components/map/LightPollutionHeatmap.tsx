import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { buildLUT } from "@/lib/lutGradient";

interface Props {
  url: string;
  maxNativeZoom?: number;
  opacity?: number;
}

/**
 * Custom Leaflet TileLayer that pulls raw grayscale VIIRS Black Marble tiles
 * and renders each tile into a canvas through a multi-pass processing pipeline:
 *
 *   1. Draw source @ high-quality smoothing
 *   2. Three progressive blur passes with `globalCompositeOperation = 'lighter'`
 *      (4px @ 0.4, 8px @ 0.3, 14px @ 0.2) to simulate atmospheric scattering
 *   3. Per-pixel luminance: 0.299R + 0.587G + 0.114B
 *   4. Non-linear boost: pow(lum/255, 0.30) × 255
 *   5. Map through the 256-entry colour LUT (see lutGradient.ts)
 *   6. 1.5px post-blur on the coloured output for a clean edge
 */
function createProcessedLayerClass() {
  const lut = buildLUT();

  return (L.TileLayer as unknown as { extend: (proto: object) => unknown }).extend({
    createTile: function (
      this: L.TileLayer,
      coords: L.Coords,
      done: (err: Error | null, tile: HTMLCanvasElement) => void
    ) {
      const tile = document.createElement("canvas") as HTMLCanvasElement;
      const size = (this as unknown as { getTileSize: () => L.Point }).getTileSize();
      tile.width = size.x;
      tile.height = size.y;

      const ctx = tile.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D | null;
      if (!ctx) { done(new Error("no 2d ctx"), tile); return tile; }

      const img = new Image();
      img.crossOrigin = "Anonymous";

      img.onload = () => {
        try {
          // Step 1 — high-quality draw
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, size.x, size.y);

          // Snapshot original pass before cumulative blurs
          const snap = document.createElement("canvas");
          snap.width = size.x; snap.height = size.y;
          snap.getContext("2d")!.drawImage(tile, 0, 0);

          // Step 2 — progressive additive blur passes
          ctx.globalCompositeOperation = "lighter";
          const passes = [
            { blur: 4,  alpha: 0.4 },
            { blur: 8,  alpha: 0.3 },
            { blur: 14, alpha: 0.2 },
          ];
          for (const p of passes) {
            ctx.filter = `blur(${p.blur}px)`;
            ctx.globalAlpha = p.alpha;
            ctx.drawImage(snap, 0, 0);
          }
          ctx.filter = "none";
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";

          // Step 3–5 — colourise via luminance + power curve + LUT
          const imageData = ctx.getImageData(0, 0, size.x, size.y);
          const data = imageData.data;
          for (let i = 0; i < data.length; i += 4) {
            const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            const boosted = Math.pow(lum / 255, 0.30) * 255;
            const idx = Math.min(255, Math.max(0, Math.floor(boosted))) * 4;
            data[i]     = lut[idx];
            data[i + 1] = lut[idx + 1];
            data[i + 2] = lut[idx + 2];
            data[i + 3] = lut[idx + 3];
          }
          ctx.putImageData(imageData, 0, 0);

          // Step 6 — final 1.5px post-blur on coloured output
          const tmp = document.createElement("canvas");
          tmp.width = size.x; tmp.height = size.y;
          tmp.getContext("2d")!.drawImage(tile, 0, 0);
          ctx.clearRect(0, 0, size.x, size.y);
          ctx.filter = "blur(1.5px)";
          ctx.drawImage(tmp, 0, 0);
          ctx.filter = "none";

          done(null, tile);
        } catch (err) {
          done(err as Error, tile);
        }
      };

      img.onerror = () => {
        // Swallow failed tiles with a transparent result — GIBS occasionally 404s.
        done(null, tile);
      };

      img.src = (this as unknown as { getTileUrl: (c: L.Coords) => string }).getTileUrl(coords);
      return tile;
    },
  });
}

let CachedLayerClass: unknown | null = null;
function getLayerClass() {
  if (!CachedLayerClass) CachedLayerClass = createProcessedLayerClass();
  return CachedLayerClass as new (url: string, opts: L.TileLayerOptions) => L.TileLayer;
}

export default function LightPollutionHeatmap({ url, maxNativeZoom = 8, opacity = 0.85 }: Props) {
  const map = useMap();
  const layerRef = useRef<L.TileLayer | null>(null);

  // Mount / remount the layer whenever the tile URL changes
  useEffect(() => {
    const LayerClass = getLayerClass();
    const layer = new LayerClass(url, {
      maxNativeZoom,
      maxZoom: 18,
      crossOrigin: "anonymous",
      opacity,
      attribution: "Imagery © NASA VIIRS Black Marble · processed client-side",
    });
    layer.addTo(map);
    layerRef.current = layer;
    return () => {
      layer.remove();
      layerRef.current = null;
    };
  }, [map, url, maxNativeZoom]);

  // Opacity updates without remounting so the slider feels live
  useEffect(() => {
    if (layerRef.current) layerRef.current.setOpacity(opacity);
  }, [opacity]);

  return null;
}
