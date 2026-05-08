import { useState } from "react";
import { MapContainer, TileLayer, ZoomControl } from "react-leaflet";
import { motion, AnimatePresence } from "framer-motion";
import type { Map as LeafletMap } from "leaflet";
import { ChevronLeft, Layers, Crosshair } from "lucide-react";
import { toast } from "sonner";

import LightPollutionHeatmap from "@/components/map/LightPollutionHeatmap";
import SpotMarkers from "@/components/map/SpotMarkers";
import MapClickCapture from "@/components/map/MapClickCapture";
import MapRefSink from "@/components/map/MapRefSink";
import LocationSearch from "@/components/map/LocationSearch";
import LocateButton from "@/components/map/LocateButton";
import MapToolsPanel, { LayerMode } from "@/components/map/MapToolsPanel";
import MapLegend from "@/components/map/MapLegend";
import AddSpotForm from "@/components/map/AddSpotForm";

import { useSpots } from "@/hooks/useSpots";

const HEATMAP_URL =
  "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png";
const RAW_DAILY_URL =
  "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_DayNightBand_At_Sensor_Radiance/default/2024-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png";

export default function LightPollutionPage() {
  const { spots, addSpot, deleteSpot } = useSpots();
  const [map, setMap] = useState<LeafletMap | null>(null);
  const [layerMode, setLayerMode] = useState<LayerMode>("heatmap");
  const [opacity, setOpacity] = useState(0.85);
  const [panelOpen, setPanelOpen] = useState(true);

  const [addOpen, setAddOpen] = useState(false);
  const [pickMode, setPickMode] = useState(false);
  const [pendingLatLng, setPendingLatLng] = useState<{ lat: number; lng: number } | null>(null);

  function handleMapClick(lat: number, lng: number) {
    if (pickMode) {
      setPendingLatLng({ lat, lng });
      setPickMode(false);
      setAddOpen(true);
      toast.success(`Picked ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    }
  }

  function openAddForm() {
    setPendingLatLng(null);
    setAddOpen(true);
  }

  function openPickOnMap() {
    setAddOpen(false);
    setPickMode(true);
    toast.info("Tap anywhere on the map to place your spot.");
  }

  return (
    <div className="relative w-full" style={{ height: "calc(100vh - 4.5rem)" }}>
      <MapContainer
        center={[-33.7, 150.3]}
        zoom={8}
        minZoom={4}
        maxZoom={18}
        worldCopyJump
        zoomControl={false}
        scrollWheelZoom
        style={{ width: "100%", height: "100%", background: "hsl(var(--background))" }}
      >
        {/* CARTO Dark Matter base */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains={["a", "b", "c", "d"]}
          maxZoom={20}
          attribution='&copy; <a href="https://carto.com/">CARTO</a> · &copy; OpenStreetMap contributors'
        />

        {/* Overlay — keyed so switching layers forces a full remount */}
        {layerMode === "heatmap" && (
          <LightPollutionHeatmap
            key="heatmap"
            url={HEATMAP_URL}
            maxNativeZoom={8}
            opacity={opacity}
          />
        )}
        {layerMode === "raw" && (
          <TileLayer
            key="raw"
            url={RAW_DAILY_URL}
            maxNativeZoom={8}
            maxZoom={18}
            opacity={opacity}
            attribution="NASA GIBS · VIIRS SNPP Day/Night Band"
          />
        )}

        <SpotMarkers spots={spots} onDelete={deleteSpot} />
        <MapClickCapture onClick={handleMapClick} />
        <MapRefSink onReady={setMap} />

        <ZoomControl position="bottomleft" />
      </MapContainer>

      {/* Top search bar + locate button */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-2 w-[calc(100%-5.5rem)] md:w-[calc(100%-2rem)] max-w-2xl">
        <div className="flex-1 min-w-0">
          <LocationSearch map={map} />
        </div>
        <LocateButton map={map} />
      </div>

      {/* Panel toggle — desktop */}
      <button
        onClick={() => setPanelOpen(!panelOpen)}
        className="hidden md:flex absolute top-[4.75rem] left-4 z-[1001] items-center justify-center rounded-full p-2 shadow-2xl border border-border"
        style={{ background: "hsl(var(--card) / 0.92)", backdropFilter: "blur(12px)" }}
        aria-label="Toggle tools"
        title={panelOpen ? "Hide tools" : "Show tools"}
      >
        {panelOpen ? (
          <ChevronLeft size={18} />
        ) : (
          <Layers size={18} style={{ color: "hsl(var(--primary))" }} />
        )}
      </button>

      {/* Desktop side panel */}
      <AnimatePresence>
        {panelOpen && (
          <motion.aside
            key="tools"
            initial={{ x: -380, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -380, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            className="hidden md:block absolute top-[4.75rem] left-16 z-[1000] w-[340px] max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl card-surface !p-5 shadow-2xl"
            style={{ background: "hsl(var(--card) / 0.95)", backdropFilter: "blur(16px)" }}
          >
            <MapToolsPanel
              map={map}
              layerMode={layerMode}
              setLayerMode={setLayerMode}
              opacity={opacity}
              setOpacity={setOpacity}
              spots={spots}
              onAdd={openAddForm}
              onDelete={deleteSpot}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile bottom sheet */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 z-[1000]">
        <details
          className="group rounded-t-2xl border-t border-border overflow-hidden"
          style={{ background: "hsl(var(--card) / 0.97)", backdropFilter: "blur(16px)" }}
        >
          <summary className="flex items-center justify-center gap-2 font-semibold cursor-pointer py-3 text-sm list-none">
            <Layers size={14} style={{ color: "hsl(var(--primary))" }} />
            Map tools
            <span className="text-muted-foreground text-xs ml-1 group-open:hidden">· tap to open</span>
            <span className="text-muted-foreground text-xs ml-1 hidden group-open:inline">· tap to close</span>
          </summary>
          <div className="px-5 pb-5 max-h-[55vh] overflow-y-auto">
            <MapToolsPanel
              map={map}
              layerMode={layerMode}
              setLayerMode={setLayerMode}
              opacity={opacity}
              setOpacity={setOpacity}
              spots={spots}
              onAdd={openAddForm}
              onDelete={deleteSpot}
            />
          </div>
        </details>
      </div>

      {/* Desktop legend — bottom right */}
      <div className="hidden md:block absolute bottom-4 right-4 z-[1000]">
        <MapLegend />
      </div>

      {/* Pick-mode banner */}
      {pickMode && (
        <div className="absolute inset-x-0 top-20 z-[1500] flex justify-center pointer-events-none">
          <div
            className="pill pointer-events-auto shadow-2xl !px-4 !py-2 !text-sm"
            style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }}
          >
            <Crosshair size={14} /> Click on the map to place your spot
            <button
              onClick={() => setPickMode(false)}
              className="ml-3 underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              cancel
            </button>
          </div>
        </div>
      )}

      {/* Add spot modal */}
      {addOpen && (
        <AddSpotForm
          initialLatLng={pendingLatLng}
          onSave={(s) => { addSpot(s); toast.success(`Added "${s.name}".`); }}
          onClose={() => setAddOpen(false)}
          onPickOnMap={openPickOnMap}
        />
      )}
    </div>
  );
}
