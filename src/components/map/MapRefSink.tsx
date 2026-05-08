import { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";

/**
 * Bridges the Leaflet map instance out to the parent component so external
 * overlays (search, locate, panel) can call flyTo / locate without having
 * to live inside <MapContainer>.
 */
export default function MapRefSink({ onReady }: { onReady: (map: LeafletMap) => void }) {
  const map = useMap();
  useEffect(() => { onReady(map); }, [map, onReady]);
  return null;
}
