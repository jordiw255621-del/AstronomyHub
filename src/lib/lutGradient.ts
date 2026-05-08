/**
 * 256-entry RGBA colour lookup table used to colourise raw VIIRS luminance
 * tiles into a vibrant light-pollution heatmap.
 *
 * Gradient (position, r, g, b, a):
 *   0   →   transparent black
 *   15  →   dark navy
 *   …   →   blue → cyan → green → yellow-green → yellow → gold →
 *   …   →   orange → red → crimson → magenta → light magenta
 *   255 →   white
 *
 * Alpha ramps gradually so faint suburban glow fades in smoothly instead of
 * appearing as hard tile boundaries.
 */

type Stop = [number, number, number, number, number]; // pos, r, g, b, a

const STOPS: Stop[] = [
  [0,   0,   0,   0,   0],
  [12,  4,   8,   28,  60],
  [28,  8,   20,  60,  90],
  [48,  12,  42,  120, 120],
  [70,  20,  85,  200, 150],
  [92,  35,  170, 230, 180],
  [108, 45,  210, 200, 195],
  [125, 55,  225, 140, 210],
  [142, 130, 230, 80,  220],
  [158, 205, 225, 55,  228],
  [172, 240, 215, 50,  235],
  [186, 255, 180, 40,  242],
  [200, 255, 130, 30,  246],
  [214, 240, 70,  35,  250],
  [224, 210, 40,  65,  252],
  [234, 215, 55,  140, 254],
  [242, 230, 110, 200, 255],
  [250, 245, 180, 230, 255],
  [255, 255, 255, 255, 255],
];

let cached: Uint8ClampedArray | null = null;

/** Build (once) a flat 256×4 RGBA LUT via linear interpolation between stops. */
export function buildLUT(): Uint8ClampedArray {
  if (cached) return cached;
  const lut = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) {
    let a: Stop = STOPS[0];
    let b: Stop = STOPS[STOPS.length - 1];
    for (let s = 0; s < STOPS.length - 1; s++) {
      if (i >= STOPS[s][0] && i <= STOPS[s + 1][0]) {
        a = STOPS[s];
        b = STOPS[s + 1];
        break;
      }
    }
    const span = (b[0] - a[0]) || 1;
    const t = (i - a[0]) / span;
    lut[i * 4 + 0] = Math.round(a[1] + (b[1] - a[1]) * t);
    lut[i * 4 + 1] = Math.round(a[2] + (b[2] - a[2]) * t);
    lut[i * 4 + 2] = Math.round(a[3] + (b[3] - a[3]) * t);
    lut[i * 4 + 3] = Math.round(a[4] + (b[4] - a[4]) * t);
  }
  cached = lut;
  return lut;
}

/** CSS `linear-gradient(...)` string that mirrors the LUT for legends. */
export function lutGradientCSS(): string {
  const lut = buildLUT();
  const stops: string[] = [];
  for (const [pos] of STOPS) {
    const r = lut[pos * 4];
    const g = lut[pos * 4 + 1];
    const b = lut[pos * 4 + 2];
    const a = (lut[pos * 4 + 3] / 255).toFixed(2);
    stops.push(`rgba(${r},${g},${b},${a}) ${((pos / 255) * 100).toFixed(0)}%`);
  }
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}
