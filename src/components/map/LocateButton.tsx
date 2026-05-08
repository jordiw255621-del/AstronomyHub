import { useState } from "react";
import { Crosshair, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Map as LeafletMap } from "leaflet";

export default function LocateButton({ map }: { map: LeafletMap | null }) {
  const [locating, setLocating] = useState(false);

  function locate() {
    if (!map) return;
    if (!navigator.geolocation) { toast.error("Geolocation not supported in this browser."); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        map.flyTo([pos.coords.latitude, pos.coords.longitude], 13, { duration: 1.5 });
        toast.success("Centred on your location.");
        setLocating(false);
      },
      () => {
        toast.error("Couldn't get your location.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <button
      onClick={locate}
      disabled={locating || !map}
      className="rounded-full p-2.5 shadow-2xl border transition-colors"
      style={{
        background: "hsl(var(--card) / 0.92)", borderColor: "hsl(var(--border))",
        backdropFilter: "blur(12px)",
      }}
      aria-label="Locate me"
      title="Centre on my location"
    >
      {locating
        ? <Loader2 size={18} className="animate-spin" style={{ color: "hsl(var(--primary))" }} />
        : <Crosshair size={18} style={{ color: "hsl(var(--primary))" }} />}
    </button>
  );
}
