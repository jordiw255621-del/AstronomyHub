import { useMemo } from "react";

/**
 * Simple Conway-style moon phase approximation.
 * Returns phase [0..1) where 0 = new, 0.5 = full.
 */
function calcMoonPhase(date = new Date()) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  let y = year, m = month;
  if (m < 3) { y -= 1; m += 12; }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
  const daysSinceNew = jd - 2451549.5;
  const newMoons = daysSinceNew / 29.53058867;
  const phase = newMoons - Math.floor(newMoons);
  const illumination = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  const age = phase * 29.53;
  return { phase, illumination, age };
}

function phaseName(phase: number) {
  if (phase < 0.03 || phase > 0.97) return "New Moon";
  if (phase < 0.22) return "Waxing Crescent";
  if (phase < 0.28) return "First Quarter";
  if (phase < 0.47) return "Waxing Gibbous";
  if (phase < 0.53) return "Full Moon";
  if (phase < 0.72) return "Waning Gibbous";
  if (phase < 0.78) return "Last Quarter";
  return "Waning Crescent";
}

export default function MoonPhase({ compact = false }: { compact?: boolean }) {
  const { phase, illumination, age } = useMemo(() => calcMoonPhase(new Date()), []);
  const name = phaseName(phase);

  // Render a simple SVG moon
  const r = 52;
  const waxing = phase < 0.5;
  const k = Math.cos(phase * 2 * Math.PI);
  const rx = Math.abs(k) * r;

  return (
    <div className={`card-surface ${compact ? "p-4" : "p-6"} flex items-center gap-5`}>
      <svg width={compact ? 80 : 120} height={compact ? 80 : 120} viewBox="-60 -60 120 120" aria-hidden>
        <defs>
          <radialGradient id="moonGrad" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#FFF6D8" />
            <stop offset="100%" stopColor="#D9C38A" />
          </radialGradient>
        </defs>
        <circle r={r} fill="hsl(var(--muted))" />
        <circle r={r} fill="url(#moonGrad)" />
        {/* Shadow overlay using ellipse */}
        <g>
          {phase < 0.5 ? (
            <>
              <rect x={waxing ? -r : 0} y={-r} width={r} height={r * 2} fill="hsl(var(--muted))" />
              <ellipse cx={0} cy={0} rx={rx} ry={r} fill={k > 0 ? "hsl(var(--muted))" : "url(#moonGrad)"} />
            </>
          ) : (
            <>
              <rect x={0} y={-r} width={r} height={r * 2} fill="hsl(var(--muted))" />
              <ellipse cx={0} cy={0} rx={rx} ry={r} fill={k > 0 ? "url(#moonGrad)" : "hsl(var(--muted))"} />
            </>
          )}
        </g>
        <circle r={r} fill="none" stroke="hsl(var(--border))" />
      </svg>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Moon tonight • Sydney</div>
        <div className="font-display text-2xl md:text-3xl mt-1" style={{ color: "hsl(var(--primary))" }}>{name}</div>
        <div className="text-sm text-muted-foreground mt-1">
          {Math.round(illumination * 100)}% illuminated · {age.toFixed(1)} days old
        </div>
      </div>
    </div>
  );
}
