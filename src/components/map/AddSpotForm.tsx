import { useEffect, useRef, useState } from "react";
import { MapPin, Search, Loader2, X, Save, Crosshair } from "lucide-react";
import { toast } from "sonner";
import { ObservingSpot } from "@/data/observingSpots";
import { bortleColor } from "@/lib/spotAnalysis";
import { fetchBortleScale } from "@/lib/lightPollution";

interface Suggestion { display_name: string; lat: string; lon: string; }

interface Props {
  initialLatLng: { lat: number; lng: number } | null;
  onSave: (spot: Omit<ObservingSpot, "id" | "custom">) => void;
  onClose: () => void;
  onPickOnMap: () => void;
}

/**
 * Modal form for creating a custom observing spot.
 * Uses Nominatim (OpenStreetMap) for address autocomplete — no API key required.
 * For Google Places autocomplete instead, swap the fetch URL + field mapping.
 */
export default function AddSpotForm({ initialLatLng, onSave, onClose, onPickOnMap }: Props) {
  const [name, setName] = useState("");
  const [bortle, setBortle] = useState(5);
  const [note, setNote] = useState("");
  const [region, setRegion] = useState("Custom");
  const [lat, setLat] = useState(initialLatLng ? initialLatLng.lat.toFixed(6) : "");
  const [lon, setLon] = useState(initialLatLng ? initialLatLng.lng.toFixed(6) : "");

  const [addressQuery, setAddressQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [fetchingBortle, setFetchingBortle] = useState(false);
  const tRef = useRef<number | null>(null);
  const bortleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialLatLng) {
      setLat(initialLatLng.lat.toFixed(6));
      setLon(initialLatLng.lng.toFixed(6));
    }
  }, [initialLatLng]);

  // Auto-detect Bortle from VIIRS tile whenever valid coordinates are set
  useEffect(() => {
    const la = parseFloat(lat);
    const lo = parseFloat(lon);
    if (isNaN(la) || isNaN(lo) || la < -90 || la > 90 || lo < -180 || lo > 180) return;
    if (bortleTimerRef.current) window.clearTimeout(bortleTimerRef.current);
    bortleTimerRef.current = window.setTimeout(async () => {
      setFetchingBortle(true);
      const b = await fetchBortleScale(la, lo);
      setBortle(b);
      setFetchingBortle(false);
    }, 400);
    return () => { if (bortleTimerRef.current) window.clearTimeout(bortleTimerRef.current); };
  }, [lat, lon]);

  useEffect(() => {
    if (addressQuery.trim().length < 3) { setSuggestions([]); return; }
    if (tRef.current) window.clearTimeout(tRef.current);
    tRef.current = window.setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addressQuery)}&format=json&limit=5`,
          { headers: { "Accept-Language": "en" } }
        );
        const json = (await res.json()) as Suggestion[];
        setSuggestions(json);
        setSuggestOpen(true);
      } catch { /* noop */ }
      finally { setSearching(false); }
    }, 300);
    return () => { if (tRef.current) window.clearTimeout(tRef.current); };
  }, [addressQuery]);

  function pickSuggestion(s: Suggestion) {
    setLat(parseFloat(s.lat).toFixed(6));
    setLon(parseFloat(s.lon).toFixed(6));
    setAddressQuery(s.display_name);
    if (!name) setName(s.display_name.split(",")[0].trim());
    const parts = s.display_name.split(",").map((p) => p.trim());
    if (parts.length >= 2) setRegion(parts[parts.length - 2]);
    setSuggestOpen(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const la = parseFloat(lat), lo = parseFloat(lon);
    if (!name.trim()) { toast.error("Give your spot a name."); return; }
    if (isNaN(la) || isNaN(lo)) { toast.error("Pick a location first."); return; }
    if (la < -90 || la > 90 || lo < -180 || lo > 180) { toast.error("Coordinates out of range."); return; }
    onSave({
      name: name.trim(),
      lat: la, lon: lo,
      bortle,
      note: note.trim() || "Custom spot",
      region: region.trim() || "Custom",
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[3000] grid place-items-center p-4"
      style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
    >
      <div className="w-full max-w-lg rounded-2xl card-surface max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Add an observing spot</div>
            <h2 className="font-display text-2xl mt-0.5">Where are you watching from?</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-muted" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Field label="Address search · autocomplete">
            <div className="relative">
              <div
                className="flex items-center gap-2 rounded-lg px-3 py-2"
                style={{ background: "hsl(var(--input))" }}
              >
                <Search size={14} style={{ color: "hsl(var(--primary))" }} />
                <input
                  value={addressQuery}
                  onChange={(e) => setAddressQuery(e.target.value)}
                  placeholder="Start typing a suburb or address…"
                  className="flex-1 bg-transparent outline-none text-sm"
                />
                {searching && <Loader2 size={14} className="animate-spin text-muted-foreground" />}
              </div>
              {suggestOpen && suggestions.length > 0 && (
                <div
                  className="absolute top-full mt-1 w-full rounded-lg shadow-2xl border border-border z-10 max-h-60 overflow-y-auto"
                  style={{ background: "hsl(var(--card))" }}
                >
                  {suggestions.map((s, i) => (
                    <button
                      key={i} type="button" onClick={() => pickSuggestion(s)}
                      className="w-full text-left px-3 py-2 text-sm flex items-start gap-2 hover:bg-muted/60 border-b border-border last:border-0"
                    >
                      <MapPin size={12} className="mt-1 shrink-0" style={{ color: "hsl(var(--primary))" }} />
                      <span className="line-clamp-2">{s.display_name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Powered by OpenStreetMap — free and key-less. Click a result to fill in the coordinates.
            </div>
          </Field>

          <button type="button" onClick={onPickOnMap} className="btn-ghost w-full">
            <Crosshair size={16} /> Or pick a point on the map
          </button>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Latitude">
              <input
                value={lat} onChange={(e) => setLat(e.target.value)}
                placeholder="-33.6368"
                className="w-full bg-input rounded-lg px-3 py-2 text-sm font-mono"
              />
            </Field>
            <Field label="Longitude">
              <input
                value={lon} onChange={(e) => setLon(e.target.value)}
                placeholder="150.2874"
                className="w-full bg-input rounded-lg px-3 py-2 text-sm font-mono"
              />
            </Field>
          </div>

          <Field label="Name">
            <input
              value={name} onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mt Banks lookout"
              className="w-full bg-input rounded-lg px-3 py-2 text-sm"
            />
          </Field>

          <Field label="Region (optional)">
            <input
              value={region} onChange={(e) => setRegion(e.target.value)}
              placeholder="NSW"
              className="w-full bg-input rounded-lg px-3 py-2 text-sm"
            />
          </Field>

          <Field label={`Bortle class · ${bortle}`}>
            <div className="flex items-center gap-3">
              <span
                className="inline-grid place-items-center w-7 h-7 rounded-full text-xs font-bold text-white shrink-0"
                style={{ background: bortleColor(bortle) }}
              >{bortle}</span>
              <input
                type="range" min={1} max={9} value={bortle}
                onChange={(e) => setBortle(parseInt(e.target.value))}
                className="flex-1 accent-[hsl(var(--primary))]"
              />
              {fetchingBortle && <Loader2 size={14} className="animate-spin text-muted-foreground shrink-0" />}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>1 — pristine dark</span>
              <span>9 — inner city</span>
            </div>
            {!fetchingBortle && lat && lon && (
              <div className="text-xs text-muted-foreground mt-0.5">Auto-detected from VIIRS satellite data · adjust if needed</div>
            )}
          </Field>

          <Field label="Notes (optional)">
            <textarea
              value={note} onChange={(e) => setNote(e.target.value)} rows={2}
              placeholder="Access, best season, any warnings…"
              className="w-full bg-input rounded-lg px-3 py-2 text-sm"
            />
          </Field>

          <div className="flex gap-2 pt-2">
            <button type="submit" className="btn-primary flex-1">
              <Save size={16} /> Save spot
            </button>
            <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
