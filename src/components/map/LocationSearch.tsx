import { useEffect, useRef, useState } from "react";
import { Search, X, MapPin, Loader2 } from "lucide-react";
import type { Map as LeafletMap } from "leaflet";
import { saveLastSearch, loadLastSearch } from "@/lib/lightPollution";

interface Suggestion {
  display_name: string;
  lat: string;
  lon: string;
  type?: string;
}

interface Props {
  map: LeafletMap | null;
}

/**
 * OpenStreetMap (Nominatim) powered autocomplete search.
 * Nominatim is a free, keyless drop-in for Google Places for basic geocoding.
 * Swap to Google Places by replacing the fetch URL and field mapping.
 */
export default function LocationSearch({ map }: Props) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const tRef = useRef<number | null>(null);

  // Pre-populate from last location searched on either page.
  // skipFetchRef suppresses the auto-search that would otherwise fire on mount.
  const lastSearch = loadLastSearch();
  const [query, setQuery] = useState(lastSearch?.query ?? "");
  const skipFetchRef = useRef(!!lastSearch);

  // Debounced Nominatim fetch
  useEffect(() => {
    if (skipFetchRef.current) { skipFetchRef.current = false; return; }
    if (query.trim().length < 3) { setSuggestions([]); return; }
    if (tRef.current) window.clearTimeout(tRef.current);
    tRef.current = window.setTimeout(async () => {
      setLoading(true);
      try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=6&addressdetails=1`;
        const res = await fetch(url, { headers: { "Accept-Language": "en" } });
        const json = (await res.json()) as Suggestion[];
        setSuggestions(json);
        setOpen(true);
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 280);
    return () => { if (tRef.current) window.clearTimeout(tRef.current); };
  }, [query]);

  // Close when clicking outside
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function pick(s: Suggestion) {
    if (!map) return;
    const lat = parseFloat(s.lat);
    const lon = parseFloat(s.lon);
    map.flyTo([lat, lon], 13, { duration: 1.2 });
    skipFetchRef.current = true;
    setQuery(s.display_name.split(",")[0]);
    setOpen(false);
    saveLastSearch({ query: s.display_name.split(",")[0], lat, lon });
  }

  return (
    <div ref={boxRef} className="relative w-full">
      <div
        className="flex items-center gap-2 rounded-full px-4 py-2.5 shadow-2xl border"
        style={{ background: "hsl(var(--card) / 0.92)", borderColor: "hsl(var(--border))", backdropFilter: "blur(12px)" }}
      >
        <Search size={16} style={{ color: "hsl(var(--primary))" }} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder="Search a suburb, town or address…"
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
        />
        {loading && <Loader2 size={14} className="animate-spin text-muted-foreground" />}
        {query && !loading && (
          <button
            onClick={() => { setQuery(""); setSuggestions([]); setOpen(false); }}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Clear"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {open && suggestions.length > 0 && (
        <div
          className="absolute top-full mt-2 w-full rounded-2xl overflow-hidden shadow-2xl border border-border z-[2000]"
          style={{ background: "hsl(var(--card))", backdropFilter: "blur(16px)" }}
        >
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => pick(s)}
              className="w-full text-left px-4 py-2.5 text-sm flex items-start gap-2 hover:bg-muted/60 border-b border-border last:border-0"
            >
              <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "hsl(var(--primary))" }} />
              <span className="line-clamp-2">{s.display_name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
