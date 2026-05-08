import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { ObservingSpot } from "@/data/observingSpots";
import { bortleColor } from "@/lib/spotAnalysis";
import SpotPopupContent from "./SpotPopupContent";

function makeIcon(bortle: number) {
  const color = bortleColor(bortle);
  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;width:26px;height:26px;display:grid;place-items:center;">
        <div style="position:absolute;inset:-5px;border-radius:50%;background:${color};opacity:0.25;"></div>
        <div style="position:absolute;inset:-2px;border-radius:50%;background:${color};opacity:0.45;"></div>
        <div style="width:22px;height:22px;border-radius:50%;background:${color};
             border:2px solid rgba(255,255,255,0.96);
             box-shadow:0 2px 10px rgba(0,0,0,0.55);
             font-size:11px;color:#fff;font-weight:800;
             display:grid;place-items:center;font-family:ui-sans-serif,system-ui;">${bortle}</div>
      </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
}

interface Props {
  spots: ObservingSpot[];
  onDelete: (id: string) => void;
}

export default function SpotMarkers({ spots, onDelete }: Props) {
  return (
    <>
      {spots.map((s) => (
        <Marker key={s.id} position={[s.lat, s.lon]} icon={makeIcon(s.bortle)}>
          <Popup maxWidth={320} minWidth={280} className="lp-popup">
            <SpotPopupContent spot={s} onDelete={onDelete} />
          </Popup>
        </Marker>
      ))}
    </>
  );
}
