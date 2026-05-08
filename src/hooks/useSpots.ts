import { useCallback, useEffect, useState } from "react";
import { defaultSpots, ObservingSpot } from "@/data/observingSpots";

const CUSTOM_KEY = "ah:customSpots";

/**
 * Spot store that mirrors the shape of a future `/spots/list` endpoint.
 *
 * The current implementation is localStorage-backed because OnSpace Cloud
 * isn't enabled yet. Swap the three `localStorage.*` calls for `fetch()`
 * against `/spots/list`, `/spots/create`, `/spots/delete` when the backend
 * is ready — the rest of the app stays unchanged.
 */
export function useSpots() {
  const [spots, setSpots] = useState<ObservingSpot[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      // Shape this like an API call so it's easy to swap later.
      //   const custom = await fetch("/spots/list").then(r => r.json());
      const raw = localStorage.getItem(CUSTOM_KEY);
      const custom: ObservingSpot[] = raw ? JSON.parse(raw) : [];
      setSpots([...defaultSpots, ...custom]);
    } catch {
      setSpots([...defaultSpots]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const addSpot = useCallback(
    (spot: Omit<ObservingSpot, "id" | "custom">): ObservingSpot => {
      const next: ObservingSpot = { ...spot, id: "custom-" + Date.now(), custom: true };
      const raw = localStorage.getItem(CUSTOM_KEY);
      const list: ObservingSpot[] = raw ? JSON.parse(raw) : [];
      list.push(next);
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
      setSpots([...defaultSpots, ...list]);
      return next;
    },
    []
  );

  const deleteSpot = useCallback((id: string) => {
    const raw = localStorage.getItem(CUSTOM_KEY);
    const list: ObservingSpot[] = raw ? JSON.parse(raw) : [];
    const filtered = list.filter((s) => s.id !== id);
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(filtered));
    setSpots([...defaultSpots, ...filtered]);
  }, []);

  return { spots, loading, addSpot, deleteSpot, reload };
}
