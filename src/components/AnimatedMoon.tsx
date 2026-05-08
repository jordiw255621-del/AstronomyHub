import { motion } from "framer-motion";
import { useMemo } from "react";

interface Props { size?: number }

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

const CRATERS = [
  { x: -34, y: -28, r: 14, op: 0.9 }, { x: 38, y: 18, r: 12, op: 0.85 },
  { x: 12, y: -48, r: 7, op: 0.8 }, { x: -58, y: 12, r: 9, op: 0.7 },
  { x: -12, y: 55, r: 11, op: 0.85 }, { x: 48, y: -38, r: 6, op: 0.75 },
  { x: -62, y: -8, r: 5, op: 0.7 }, { x: 32, y: 58, r: 7, op: 0.8 },
  { x: -28, y: 68, r: 4, op: 0.7 }, { x: 62, y: -15, r: 5, op: 0.75 },
  { x: 2, y: -5, r: 4, op: 0.6 }, { x: 18, y: 38, r: 5, op: 0.7 },
  { x: -42, y: 42, r: 6, op: 0.75 }, { x: 52, y: 32, r: 4, op: 0.65 },
  { x: -8, y: -70, r: 5, op: 0.7 }, { x: 72, y: 6, r: 3, op: 0.6 },
];

function moonAdvice(illum: number, phase: number) {
  if (phase < 0.03 || phase > 0.97) return "New moon — the darkest skies of the month. Ideal for faint deep-sky and galaxies.";
  if (illum < 0.25) return "Thin crescent — earthshine on the dark limb. Great for deep-sky hunting.";
  if (illum < 0.55) return "Craters along the terminator are razor-sharp tonight. Hunt Tycho, Copernicus, Plato.";
  if (illum < 0.85) return "Bright moon — stick to lunar detail, planets and bright double stars.";
  return "Full moon — a wash-out for faint DSOs. Perfect night to chase lunar mare boundaries.";
}

export default function AnimatedMoon({ size = 240 }: Props) {
  const { phase, illumination, age } = useMemo(() => calcMoonPhase(new Date()), []);
  const name = phaseName(phase);

  const r = 92;
  const k = Math.cos(phase * 2 * Math.PI);
  const rx = Math.abs(k) * r;
  const waxing = phase < 0.5;

  return (
    <div className="card-surface relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: size * 1.6, height: size * 1.6,
          background: "radial-gradient(circle, hsl(var(--primary)/0.16) 0%, transparent 60%)",
        }}
      />
      <div className="flex items-center gap-6 flex-wrap relative">
        <motion.div
          animate={{ rotate: [0, 1.5, 0, -1.5, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: size, height: size }}
          className="relative shrink-0"
        >
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <svg viewBox="-110 -110 220 220" width={size} height={size}>
              <defs>
                <radialGradient id="am-surface" cx="35%" cy="30%" r="75%">
                  <stop offset="0%" stopColor="#FFFBEB" />
                  <stop offset="30%" stopColor="#F5E4B8" />
                  <stop offset="65%" stopColor="#D4B877" />
                  <stop offset="90%" stopColor="#8A7350" />
                  <stop offset="100%" stopColor="#3D3020" />
                </radialGradient>
                <radialGradient id="am-glow" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(255, 237, 180, 0.55)" />
                  <stop offset="60%" stopColor="rgba(255, 237, 180, 0.12)" />
                  <stop offset="100%" stopColor="rgba(255, 237, 180, 0)" />
                </radialGradient>
                <radialGradient id="am-crater" cx="40%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="rgba(255,240,200,0.3)" />
                  <stop offset="50%" stopColor="rgba(90,70,40,0.55)" />
                  <stop offset="100%" stopColor="rgba(40,30,10,0.75)" />
                </radialGradient>
                <filter id="am-soft"><feGaussianBlur stdDeviation="1.3" /></filter>
                <clipPath id="am-clip"><circle r={r} /></clipPath>
              </defs>
              <circle r={r + 14} fill="url(#am-glow)" />
              <circle r={r} fill="url(#am-surface)" />
              <g clipPath="url(#am-clip)" opacity="0.28">
                <ellipse cx="-20" cy="-30" rx="24" ry="18" fill="#5A4A30" />
                <ellipse cx="22" cy="8" rx="26" ry="20" fill="#5A4A30" />
                <ellipse cx="-5" cy="35" rx="18" ry="14" fill="#5A4A30" />
                <ellipse cx="42" cy="-42" rx="12" ry="10" fill="#5A4A30" />
                <ellipse cx="-48" cy="20" rx="14" ry="10" fill="#5A4A30" />
              </g>
              <g clipPath="url(#am-clip)">
                {CRATERS.map((c, i) => (
                  <g key={i} filter="url(#am-soft)">
                    <circle cx={c.x} cy={c.y} r={c.r} fill="url(#am-crater)" opacity={c.op} />
                    <circle cx={c.x - c.r * 0.25} cy={c.y - c.r * 0.25} r={c.r * 0.4} fill="rgba(255,245,210,0.2)" opacity={c.op * 0.6} />
                  </g>
                ))}
              </g>
              <g clipPath="url(#am-clip)">
                {phase < 0.03 || phase > 0.97 ? (
                  <circle r={r} fill="rgba(10,10,20,0.92)" />
                ) : phase > 0.47 && phase < 0.53 ? null : (
                  <>
                    <rect x={waxing ? -r : 0} y={-r} width={r} height={r * 2} fill="rgba(10,10,20,0.82)" />
                    <ellipse cx={0} cy={0} rx={rx} ry={r}
                      fill={waxing
                        ? (k > 0 ? "rgba(10,10,20,0.82)" : "none")
                        : (k > 0 ? "none" : "rgba(10,10,20,0.82)")} />
                  </>
                )}
              </g>
              <circle r={r} fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
              <circle r={r - 1} fill="none" stroke="rgba(255,240,200,0.12)" strokeWidth="0.5" />
            </svg>
          </motion.div>
          {[0, 1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                top: `${15 + Math.sin(i * 1.2) * 40}%`,
                left: `${15 + Math.cos(i * 1.2) * 40}%`,
                width: 3, height: 3,
                background: "hsl(var(--primary))",
                filter: "blur(0.5px)",
              }}
              animate={{ opacity: [0.15, 1, 0.15], scale: [0.6, 1.4, 0.6] }}
              transition={{ duration: 2.5 + i * 0.4, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.div>
        <div className="flex-1 min-w-[180px]">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Moon tonight · Sydney</div>
          <div className="font-display text-3xl md:text-4xl mt-2" style={{ color: "hsl(var(--primary))" }}>{name}</div>
          <div className="mt-3 flex items-baseline gap-6">
            <div>
              <div className="font-display text-2xl font-semibold">{Math.round(illumination * 100)}%</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Illuminated</div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold">{age.toFixed(1)}d</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Lunar age</div>
            </div>
          </div>
          <div className="mt-4 text-sm text-muted-foreground leading-relaxed">{moonAdvice(illumination, phase)}</div>
        </div>
      </div>
    </div>
  );
}
