import { ObservingSpot } from "@/data/observingSpots";

export interface SpotAnalysis {
  cloud: number;             // %
  rain: number;              // mm
  tempMin: number;           // °C
  tempMax: number;           // °C
  windSpeed: number;         // km/h
  humidity: number;          // %
  moonIllum: number;         // %
  moonPhaseName: string;
  bortle: number;
  score: number;             // 0-100, higher = better for observing tonight
  verdict: "Excellent" | "Good" | "Fair" | "Poor";
  summary: string;
  tips: string[];
  forecast: Array<{ date: string; cloud: number; rain: number; score: number; verdict: string }>;
}

// Module-level cache so re-opening popups doesn't spam Open-Meteo
const cache = new Map<string, Promise<SpotAnalysis>>();

export function analyzeSpot(spot: ObservingSpot): Promise<SpotAnalysis> {
  const key = `${spot.lat.toFixed(3)},${spot.lon.toFixed(3)}:${spot.bortle}`;
  if (!cache.has(key)) cache.set(key, doFetch(spot));
  return cache.get(key)!;
}

async function doFetch(spot: ObservingSpot): Promise<SpotAnalysis> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}` +
    `&current=cloud_cover,precipitation,temperature_2m,relative_humidity_2m,wind_speed_10m` +
    `&daily=cloud_cover_mean,precipitation_sum,temperature_2m_max,temperature_2m_min` +
    `&timezone=auto&forecast_days=5`;

  const res = await fetch(url);
  const json = await res.json();

  const cur = json.current || {};
  const daily = json.daily || {};

  const cloud = Math.round(cur.cloud_cover ?? daily.cloud_cover_mean?.[0] ?? 0);
  const rain = cur.precipitation ?? daily.precipitation_sum?.[0] ?? 0;
  const tempMin = Math.round(daily.temperature_2m_min?.[0] ?? cur.temperature_2m ?? 0);
  const tempMax = Math.round(daily.temperature_2m_max?.[0] ?? cur.temperature_2m ?? 0);
  const windSpeed = Math.round(cur.wind_speed_10m ?? 0);
  const humidity = Math.round(cur.relative_humidity_2m ?? 0);

  const { illumination, phaseName } = moonPhase(new Date());
  const moonIllum = Math.round(illumination * 100);

  const score = calcScore({ bortle: spot.bortle, cloud, rain, moonIllum, humidity, windSpeed });
  const verdict = scoreVerdict(score);
  const summary = buildSummary({ bortle: spot.bortle, cloud, rain, moonIllum });
  const tips = buildTips({ bortle: spot.bortle, cloud, rain, moonIllum, humidity, windSpeed });

  const dates: string[] = daily.time || [];
  const forecast = dates.slice(0, 5).map((d, i) => {
    const c = Math.round(daily.cloud_cover_mean?.[i] ?? 0);
    const r = daily.precipitation_sum?.[i] ?? 0;
    const s = calcScore({ bortle: spot.bortle, cloud: c, rain: r, moonIllum, humidity, windSpeed });
    return { date: d, cloud: c, rain: r, score: s, verdict: scoreVerdict(s) };
  });

  return {
    cloud, rain, tempMin, tempMax, windSpeed, humidity,
    moonIllum, moonPhaseName: phaseName, bortle: spot.bortle,
    score, verdict, summary, tips, forecast,
  };
}

function calcScore(i: {
  bortle: number; cloud: number; rain: number;
  moonIllum: number; humidity: number; windSpeed: number;
}): number {
  let s = 100;
  s -= i.cloud * 0.6;                                       // up to -60 fully overcast
  if (i.rain > 0.1) s -= Math.min(45, 8 + i.rain * 20);     // rain severely hurts
  s -= Math.max(0, i.bortle - 2) * 3;                       // darker → better
  s -= i.moonIllum * 0.18;                                  // up to -18 full moon
  if (i.humidity > 85) s -= 8;                              // dew = fog on optics
  if (i.windSpeed > 30) s -= 10;                            // shakes the scope
  return Math.max(0, Math.min(100, Math.round(s)));
}

function scoreVerdict(s: number): SpotAnalysis["verdict"] {
  if (s >= 78) return "Excellent";
  if (s >= 58) return "Good";
  if (s >= 38) return "Fair";
  return "Poor";
}

function buildSummary(i: { bortle: number; cloud: number; rain: number; moonIllum: number }): string {
  const parts: string[] = [];
  if (i.rain > 0.3) parts.push("Rain likely — pack up the scope.");
  else if (i.cloud > 70) parts.push("Heavy cloud cover.");
  else if (i.cloud > 30) parts.push("Partly cloudy — planetary & lunar still OK.");
  else parts.push("Clear skies.");
  if (i.bortle <= 3) parts.push("Exceptionally dark — chase faint DSOs.");
  else if (i.bortle <= 5) parts.push("Suburban-rural — good for clusters, planets, brighter DSOs.");
  else parts.push("Heavy skyglow — focus on Moon, planets, doubles.");
  if (i.moonIllum > 70) parts.push("Bright moon — stick to lunar and planetary targets.");
  else if (i.moonIllum < 25) parts.push("Dark moon window — ideal for nebulae & galaxies.");
  return parts.join(" ");
}

function buildTips(i: {
  bortle: number; cloud: number; rain: number;
  moonIllum: number; humidity: number; windSpeed: number;
}): string[] {
  const tips: string[] = [];
  if (i.humidity > 85) tips.push("High humidity — bring a dew shield or 12V heater band.");
  if (i.windSpeed > 20) tips.push(`Wind ${i.windSpeed} km/h will wobble the scope — use lowest power.`);
  if (i.cloud > 40 && i.cloud < 70) tips.push("Patchy cloud — use the gaps for planets and the Moon.");
  if (i.moonIllum > 50 && i.cloud < 40) tips.push("Great night for lunar detail along the terminator.");
  if (i.bortle <= 3 && i.moonIllum < 20 && i.cloud < 25) tips.push("Rare triple-combo: dark site + no moon + clear. Chase faint galaxies.");
  if (tips.length === 0) tips.push("Conditions are nothing special — practice star-hopping on bright targets.");
  return tips;
}

// Simple Conway-style moon phase approximation
function moonPhase(date: Date) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  let y = year, m = month;
  if (m < 3) { y -= 1; m += 12; }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
  const daysSinceNew = jd - 2451549.5;
  const phase = daysSinceNew / 29.53058867 - Math.floor(daysSinceNew / 29.53058867);
  const illumination = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  const phaseName =
    phase < 0.03 || phase > 0.97 ? "New Moon" :
    phase < 0.22 ? "Waxing Crescent" :
    phase < 0.28 ? "First Quarter" :
    phase < 0.47 ? "Waxing Gibbous" :
    phase < 0.53 ? "Full Moon" :
    phase < 0.72 ? "Waning Gibbous" :
    phase < 0.78 ? "Last Quarter" : "Waning Crescent";
  return { phase, illumination, phaseName };
}

export function bortleColor(b: number): string {
  if (b <= 2) return "#22d3ee";   // cyan
  if (b <= 4) return "#3b82f6";   // blue
  if (b <= 6) return "#f59e0b";   // gold
  return "#ef4444";               // red
}
