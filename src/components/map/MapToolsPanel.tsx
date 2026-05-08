import { Plus, Trash2, Layers, Sliders, Info, ListTree } from "lucide-react";
import type { Map as LeafletMap } from "leaflet";
import { ObservingSpot } from "@/data/observingSpots";
import { bortleColor } from "@/lib/spotAnalysis";
import MapLegend from "./MapLegend";

export type LayerMode = "heatmap" | "raw" | "none";

interface Props {
  map: LeafletMap | null;
  layerMode: LayerMode;
  setLayerMode: (m: LayerMode) => void;
  opacity: number;
  setOpacity: (o: number) => void;
  spots: ObservingSpot[];
  onAdd: () => void;
  onDelete: (id: string) => void;
}

export default function MapToolsPanel({
  map, layerMode, setLayerMode, opacity, setOpacity, spots, onAdd, onDelete,
}: Props) {
  function flyTo(s: ObservingSpot) {
    if (!map) return;
    map.flyTo([s.lat, s.lon], 12, { duration: 1 });
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 rounded-md" style={{ background: "hsl(var(--primary) / 0.15)" }}>
          <Sliders size={14} style={{ color: "hsl(var(--primary))" }} />
        </div>
        <h2 className="font-display text-lg">Map tools</h2>
      </div>

      <Section icon={<Layers size={12} />} label="Overlay">
        <select
          value={layerMode}
          onChange={(e) => setLayerMode(e.target.value as LayerMode)}
          className="w-full bg-input rounded-lg px-3 py-2 text-sm border border-border"
        >
          <option value="heatmap">Light Pollution Heatmap</option>
          <option value="raw">VIIRS Daily (Satellite)</option>
          <option value="none">None</option>
        </select>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-muted-foreground w-16 shrink-0">Opacity</span>
          <input
            type="range" min={0} max={100} value={Math.round(opacity * 100)}
            onChange={(e) => setOpacity(parseInt(e.target.value) / 100)}
            className="flex-1 accent-[hsl(var(--primary))]"
            disabled={layerMode === "none"}
          />
          <span className="text-xs font-mono w-10 text-right">{Math.round(opacity * 100)}%</span>
        </div>
      </Section>

      <Section icon={<Info size={12} />} label="Brightness scale">
        <MapLegend embedded />
      </Section>

      <Section icon={<ListTree size={12} />} label={`Observing spots · ${spots.length}`}>
        <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1 -mr-1">
          {spots.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-2 p-2 rounded-lg border border-border bg-muted/30 hover:bg-muted/60 transition-colors"
            >
              <button onClick={() => flyTo(s)} className="flex-1 min-w-0 text-left">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: bortleColor(s.bortle), boxShadow: `0 0 6px ${bortleColor(s.bortle)}` }}
                  />
                  <span className="font-medium text-sm truncate">{s.name}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5 truncate">
                  Bortle {s.bortle} · {s.region}
                </div>
              </button>
              {s.custom && (
                <button
                  onClick={() => { if (confirm(`Delete "${s.name}"?`)) onDelete(s.id); }}
                  className="p-1 text-muted-foreground hover:text-destructive"
                  aria-label={`Delete ${s.name}`}
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
        <button onClick={onAdd} className="btn-primary w-full mt-3 !py-2">
          <Plus size={14} /> Add spot
        </button>
      </Section>
    </div>
  );
}

function Section({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="pb-4 mb-4 border-b border-border last:border-0 last:mb-0 last:pb-0">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground mb-2 font-semibold">
        {icon}
        {label}
      </div>
      {children}
    </div>
  );
}
