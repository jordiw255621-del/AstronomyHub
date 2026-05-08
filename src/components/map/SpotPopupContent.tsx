import { useEffect, useState } from "react";
import { Cloud, Droplet, Thermometer, Moon, Wind, Trash2, Loader2, Star } from "lucide-react";
import { ObservingSpot } from "@/data/observingSpots";
import { analyzeSpot, bortleColor, SpotAnalysis } from "@/lib/spotAnalysis";

interface Props {
  spot: ObservingSpot;
  onDelete: (id: string) => void;
}

const verdictColor = (v: SpotAnalysis["verdict"]) =>
  v === "Excellent" ? "#0a8a4f" :
  v === "Good"      ? "#1a78c2" :
  v === "Fair"      ? "#b8741f" : "#a82e2e";

export default function SpotPopupContent({ spot, onDelete }: Props) {
  const [analysis, setAnalysis] = useState<SpotAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancel = false;
    setLoading(true); setErr(null);
    analyzeSpot(spot)
      .then((a) => { if (!cancel) setAnalysis(a); })
      .catch(() => { if (!cancel) setErr("Couldn't reach Open-Meteo."); })
      .finally(() => { if (!cancel) setLoading(false); });
    return () => { cancel = true; };
  }, [spot.id]);

  return (
    <div style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif", color: "#0a0e1f", minWidth: 260 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          display: "inline-grid", placeItems: "center", width: 26, height: 26, borderRadius: "50%",
          background: bortleColor(spot.bortle), color: "#fff", fontWeight: 800, fontSize: 11,
        }}>{spot.bortle}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{spot.name}</div>
          <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>
            Bortle {spot.bortle} · {spot.lat.toFixed(4)}, {spot.lon.toFixed(4)}
          </div>
        </div>
      </div>

      {spot.note && (
        <div style={{ fontSize: 12, color: "#333", marginTop: 8, lineHeight: 1.4 }}>{spot.note}</div>
      )}

      {/* Analysis */}
      {loading && (
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#555" }}>
          <Loader2 size={12} style={{ animation: "spin 1s linear infinite" }} /> Analysing this location…
        </div>
      )}
      {err && <div style={{ marginTop: 10, fontSize: 12, color: "#a82e2e" }}>{err}</div>}

      {analysis && (
        <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: "#f3f5fb" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "#666" }}>
              Tonight's verdict
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: verdictColor(analysis.verdict) }}>
              {analysis.verdict} · {analysis.score}/100
            </div>
          </div>
          <div style={{ fontSize: 12, marginTop: 4, color: "#333", lineHeight: 1.4 }}>{analysis.summary}</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
            <Cell icon={<Cloud size={11} />} label="Cloud" value={`${analysis.cloud}%`} />
            <Cell icon={<Droplet size={11} />} label="Rain" value={`${analysis.rain.toFixed(1)} mm`} />
            <Cell icon={<Thermometer size={11} />} label="Temp" value={`${analysis.tempMin}°/${analysis.tempMax}°`} />
            <Cell icon={<Wind size={11} />} label="Wind" value={`${analysis.windSpeed} km/h`} />
            <Cell icon={<Moon size={11} />} label="Moon" value={`${analysis.moonIllum}% · ${analysis.moonPhaseName.split(" ")[0]}`} />
            <Cell icon={<Star size={11} />} label="Humidity" value={`${analysis.humidity}%`} />
          </div>

          {/* Tips */}
          {analysis.tips.length > 0 && (
            <div style={{ marginTop: 8, fontSize: 11.5, color: "#333", lineHeight: 1.45 }}>
              {analysis.tips.slice(0, 2).map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 4, marginTop: 2 }}>
                  <span style={{ color: "#b8741f" }}>•</span><span>{t}</span>
                </div>
              ))}
            </div>
          )}

          {/* Forecast strip */}
          <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
            {analysis.forecast.map((f) => (
              <div key={f.date} title={`${f.date} · ${f.cloud}% cloud · ${f.rain.toFixed(1)}mm rain`}
                style={{
                  flex: 1, textAlign: "center", fontSize: 10, padding: "4px 2px",
                  borderRadius: 6, background: "#fff",
                  border: `1px solid ${verdictColor(f.verdict as SpotAnalysis["verdict"])}33`,
                }}>
                <div style={{ color: "#888" }}>{new Date(f.date).toLocaleDateString("en-AU", { weekday: "short" })}</div>
                <div style={{ fontWeight: 700, color: verdictColor(f.verdict as SpotAnalysis["verdict"]) }}>{f.score}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {spot.custom && (
        <button
          onClick={() => { if (confirm(`Delete "${spot.name}"?`)) onDelete(spot.id); }}
          style={{
            marginTop: 10, fontSize: 12, color: "#c63939", background: "transparent",
            border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4,
            padding: 0,
          }}>
          <Trash2 size={12} /> Remove this spot
        </button>
      )}
    </div>
  );
}

function Cell({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div style={{
      background: "#fff", padding: "5px 8px", borderRadius: 6, border: "1px solid #e2e6f0",
    }}>
      <div style={{
        fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.1em", color: "#888",
        display: "flex", alignItems: "center", gap: 4,
      }}>{icon}{label}</div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: "#0a0e1f", marginTop: 1 }}>{value}</div>
    </div>
  );
}
