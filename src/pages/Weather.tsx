import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, MapPin, CloudSun, Cloud, Droplet, Gauge, Loader2 } from "lucide-react";
import { defaultSpots, ObservingSpot } from "@/data/observingSpots";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { fetchBortleScale, saveLastSearch, loadLastSearch } from "@/lib/lightPollution";

interface DailyForecast {
  dates: string[];
  cloudMean: number[];
  precipSum: number[];
  tempMax: number[];
  tempMin: number[];
}

const CUSTOM_KEY = "ah:customSpots";

export default function WeatherPage() {
  const [customSpots, setCustomSpots] = useState<ObservingSpot[]>(() => {
    try { return JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]"); }
    catch { return []; }
  });
  const allSpots = useMemo(() => [...defaultSpots, ...customSpots], [customSpots]);
  const [selectedId, setSelectedId] = useState(defaultSpots[0].id);
  const spot = allSpots.find((s) => s.id === selectedId) || allSpots[0];

  const [data, setData] = useState<DailyForecast | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(customSpots));
  }, [customSpots]);

  useEffect(() => {
    let cancel = false;
    async function go() {
      if (!spot) return;
      setLoading(true);
      setErr(null);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&daily=cloud_cover_mean,precipitation_sum,temperature_2m_max,temperature_2m_min&hourly=cloud_cover,precipitation&timezone=Australia%2FSydney&forecast_days=7`;
        const res = await fetch(url);
        const json = await res.json();
        if (cancel) return;
        if (!json.daily) throw new Error("No data");
        setData({
          dates: json.daily.time,
          cloudMean: json.daily.cloud_cover_mean ?? json.daily.cloudcover_mean ?? [],
          precipSum: json.daily.precipitation_sum,
          tempMax: json.daily.temperature_2m_max,
          tempMin: json.daily.temperature_2m_min,
        });
      } catch {
        if (!cancel) setErr("Couldn't reach Open-Meteo. Check your connection.");
      } finally {
        if (!cancel) setLoading(false);
      }
    }
    go();
    return () => { cancel = true; };
  }, [spot?.id]);

  function addCustom(name: string, lat: number, lon: number, bortle: number) {
    const id = "custom-" + Date.now();
    const entry: ObservingSpot = { id, name, lat, lon, region: "Custom", bortle, note: "Custom spot", custom: true };
    setCustomSpots((c) => [...c, entry]);
    setSelectedId(id);
    toast.success(`Added ${name}`);
  }
  function removeCustom(id: string) {
    setCustomSpots((c) => c.filter((s) => s.id !== id));
    if (selectedId === id) setSelectedId(defaultSpots[0].id);
  }

  return (
    <section className="container py-10 md:py-14">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill">Open-Meteo · Australia/Sydney</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Weather & observing conditions</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          Cloud cover and precipitation for popular observing spots near Sydney and the Blue Mountains — plus any custom sites you add.
          Lower cloud + no rain = go.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[320px,1fr] gap-6 mt-8">
        <aside className="space-y-2">
          {allSpots.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedId(s.id)}
              className={cn(
                "w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3",
                s.id === selectedId ? "bg-[hsl(var(--primary)/0.15)] border-[hsl(var(--primary))]" : "bg-muted/30 border-border hover:bg-muted/50"
              )}
            >
              <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: "hsl(var(--icon))" }}/>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold truncate">{s.name}</span>
                  {s.custom && (
                    <button
                      onClick={(e) => { e.stopPropagation(); removeCustom(s.id); }}
                      className="text-muted-foreground hover:text-destructive" aria-label="Remove"
                    ><Trash2 size={14}/></button>
                  )}
                </div>
                <div className="text-xs text-muted-foreground truncate">Bortle {s.bortle} · {s.region}</div>
              </div>
            </button>
          ))}
          <AddCustomSpot onAdd={(name, lat, lon, bortle) => addCustom(name, lat, lon, bortle)} />
        </aside>

        <div>
          <div className="card-surface">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Selected site</div>
                <h2 className="font-display text-2xl mt-1">{spot.name}</h2>
                <div className="text-sm text-muted-foreground mt-0.5">Bortle {spot.bortle} · lat {spot.lat.toFixed(3)}, lon {spot.lon.toFixed(3)}</div>
                {spot.note && <p className="text-sm mt-2 max-w-xl text-muted-foreground">{spot.note}</p>}
              </div>
            </div>

            <div className="mt-6">
              {loading && (
                <div className="flex items-center gap-2 text-muted-foreground"><Loader2 size={16} className="animate-spin"/> Fetching forecast…</div>
              )}
              {err && <div className="text-destructive text-sm">{err}</div>}
              {data && (
                <div className="grid md:grid-cols-7 gap-2">
                  {data.dates.map((d, i) => {
                    const cc = data.cloudMean[i] ?? 0;
                    const rain = data.precipSum[i] ?? 0;
                    const tmax = data.tempMax[i] ?? 0;
                    const tmin = data.tempMin[i] ?? 0;
                    const rating = scoreNight(cc, rain);
                    return (
                      <div key={d} className={cn("rounded-xl p-3 border",
                        rating.tone === "great" && "border-[hsl(var(--success))] bg-[hsl(var(--success)/0.1)]",
                        rating.tone === "ok" && "border-[hsl(var(--warning))] bg-[hsl(var(--warning)/0.08)]",
                        rating.tone === "bad" && "border-destructive bg-destructive/5",
                      )}>
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">
                          {new Date(d).toLocaleDateString("en-AU", { weekday: "short", day: "2-digit", month: "short" })}
                        </div>
                        <div className="font-display text-lg mt-1" style={{ color: "hsl(var(--primary))" }}>{rating.label}</div>
                        <div className="mt-2 space-y-1 text-sm">
                          <div className="flex items-center gap-1.5"><Cloud size={14}/> {Math.round(cc)}% cloud</div>
                          <div className="flex items-center gap-1.5"><Droplet size={14}/> {rain.toFixed(1)} mm</div>
                          <div className="flex items-center gap-1.5"><Gauge size={14}/> {Math.round(tmin)}° / {Math.round(tmax)}°</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="card-surface mt-6">
            <h3 className="font-display text-xl flex items-center gap-2"><CloudSun size={20} style={{ color: "hsl(var(--primary))" }}/> Reading the forecast</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground list-disc list-inside">
              <li><b>Cloud mean &lt; 20% & no rain</b> — ideal clear night.</li>
              <li><b>20–50%</b> — patchy, still worth a go for planetary/lunar.</li>
              <li><b>&gt; 50% or any rain</b> — probably a reading night.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function scoreNight(cloud: number, rain: number): { label: string; tone: "great" | "ok" | "bad" } {
  if (rain > 0.3 || cloud > 70) return { label: "Sit it out", tone: "bad" };
  if (cloud < 20) return { label: "Go go go", tone: "great" };
  return { label: "Worth a peek", tone: "ok" };
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

function AddCustomSpot({ onAdd }: { onAdd: (name: string, lat: number, lon: number, bortle: number) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<NominatimResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchErr, setSearchErr] = useState<string | null>(null);
  const [selected, setSelected] = useState<{ lat: number; lon: number } | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [bortle, setBortle] = useState(5);
  const [fetchingBortle, setFetchingBortle] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skipSearchRef = useRef(false);

  // Pre-populate from last location searched on either page, and detect bortle
  useEffect(() => {
    if (!open) return;
    const last = loadLastSearch();
    if (!last) return;
    skipSearchRef.current = true;
    setQuery(last.query);
    setSelected({ lat: last.lat, lon: last.lon });
    if (!name.trim()) setName(last.query.split(",")[0].trim());
    setFetchingBortle(true);
    fetchBortleScale(last.lat, last.lon).then((b) => { setBortle(b); setFetchingBortle(false); });
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  function resetForm() {
    setName(""); setQuery(""); setResults([]); setSelected(null);
    setSearching(false); setSearchErr(null); setShowDropdown(false);
    setBortle(5); setFetchingBortle(false);
  }

  useEffect(() => {
    if (skipSearchRef.current) { skipSearchRef.current = false; return; }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.length < 3) { setResults([]); setShowDropdown(false); return; }
    setSelected(null);
    const controller = new AbortController();
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      setSearchErr(null);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5`,
          { signal: controller.signal, headers: { "Accept-Language": "en" } }
        );
        const json: NominatimResult[] = await res.json();
        setResults(json);
        setShowDropdown(true);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setSearchErr("Search failed. Check your connection.");
        }
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); controller.abort(); };
  }, [query]);

  function pickResult(r: NominatimResult) {
    const coords = { lat: parseFloat(r.lat), lon: parseFloat(r.lon) };
    setSelected(coords);
    const short = r.display_name.split(",").slice(0, 2).join(",").trim();
    if (!name.trim()) setName(short);
    skipSearchRef.current = true;
    const shortQuery = r.display_name.split(",")[0];
    setQuery(shortQuery);
    setShowDropdown(false);
    saveLastSearch({ query: shortQuery, lat: coords.lat, lon: coords.lon });
    // Auto-detect Bortle from VIIRS satellite data
    setFetchingBortle(true);
    fetchBortleScale(coords.lat, coords.lon).then((b) => {
      setBortle(b);
      setFetchingBortle(false);
    });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !selected) { toast.error("Search for a location and select it first."); return; }
    onAdd(name.trim(), selected.lat, selected.lon, bortle);
    resetForm();
    setOpen(false);
  }

  return (
    <div className="rounded-xl border border-dashed border-border p-3">
      {!open ? (
        <button className="w-full btn-ghost" onClick={() => setOpen(true)}>
          <Plus size={16}/> Add custom spot
        </button>
      ) : (
        <form onSubmit={submit} className="space-y-2">
          <div className="relative">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelected(null); }}
                onFocus={() => results.length > 0 && setShowDropdown(true)}
                placeholder="Search address or place name…"
                autoComplete="off"
                className="w-full bg-input rounded-lg px-3 py-2 text-sm pr-8"
              />
              {searching && (
                <Loader2 size={14} className="animate-spin absolute right-2.5 top-2.5 text-muted-foreground"/>
              )}
            </div>
            {showDropdown && (
              <ul className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-card shadow-lg max-h-48 overflow-y-auto text-sm">
                {results.length === 0 && !searching && (
                  <li className="px-3 py-2 text-muted-foreground">No results found.</li>
                )}
                {results.map((r) => (
                  <li key={r.place_id}>
                    <button
                      type="button"
                      onClick={() => pickResult(r)}
                      className="w-full text-left px-3 py-2 hover:bg-muted/50 truncate"
                    >
                      {r.display_name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {searchErr && <p className="text-xs text-destructive">{searchErr}</p>}
          {selected && (
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              lat {selected.lat.toFixed(4)}, lon {selected.lon.toFixed(4)}
              {fetchingBortle
                ? <><Loader2 size={11} className="animate-spin"/> detecting light pollution…</>
                : <span>· Bortle {bortle}</span>
              }
            </p>
          )}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Spot name (e.g. Mt Banks lookout)"
            className="w-full bg-input rounded-lg px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <button type="submit" disabled={!selected || !name.trim()} className="btn-primary flex-1 disabled:opacity-50">Save</button>
            <button type="button" className="btn-ghost" onClick={() => { resetForm(); setOpen(false); }}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
