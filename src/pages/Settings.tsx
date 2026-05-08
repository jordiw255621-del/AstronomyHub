import { motion } from "framer-motion";
import { Palette, RotateCcw, Check } from "lucide-react";
import { useTheme, PresetId, DEFAULT_CUSTOM_THEME } from "@/hooks/useTheme";
import { toast } from "sonner";

const presets: { id: PresetId; name: string; preview: string[] }[] = [
  { id: "cosmos",  name: "Cosmos Navy", preview: ["#0B1228", "#F6C664", "#6EC1FF"] },
  { id: "red",     name: "Red Light (night vision)", preview: ["#1A0707", "#E0352F", "#8C1C15"] },
  { id: "nebula",  name: "Nebula Violet",  preview: ["#150B29", "#D070FF", "#2BDBF2"] },
  { id: "dawn",    name: "Dawn (light mode)",      preview: ["#F3F5F9", "#2E4BB3", "#F1A91B"] },
  { id: "emerald", name: "Emerald Aurora", preview: ["#081E17", "#2ADB8A", "#2AC7E0"] },
];

export default function Settings() {
  const { preset, custom, setPreset, setCustom, resetCustom } = useTheme();

  function setField<K extends keyof typeof custom>(k: K, v: (typeof custom)[K]) {
    setCustom({ ...custom, [k]: v });
  }

  return (
    <section className="container py-10 md:py-14">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill"><Palette size={12}/> Theme & personalisation</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Make it yours</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          Pick a preset or dial in your own colours. Changes save automatically in your browser.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[1.1fr,1fr] gap-6 mt-8">
        <div className="card-surface">
          <h2 className="font-display text-2xl">Preset themes</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            {presets.map((p) => {
              const active = preset === p.id;
              return (
                <button key={p.id} onClick={() => { setPreset(p.id); toast.success(`Theme: ${p.name}`); }}
                  className={`rounded-xl p-4 border text-left transition-colors flex items-center gap-4 ${active ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.1)]" : "border-border bg-muted/30 hover:bg-muted/60"}`}>
                  <div className="flex">
                    {p.preview.map((c, i) => <div key={i} className="w-7 h-9 rounded-md -ml-1 first:ml-0 border border-black/30" style={{ background: c }}/>)}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-xs text-muted-foreground">Preset</div>
                  </div>
                  {active && <Check size={18} style={{ color: "hsl(var(--primary))" }}/>}
                </button>
              );
            })}
            <button onClick={() => setPreset("custom")}
              className={`rounded-xl p-4 border text-left transition-colors ${preset === "custom" ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.1)]" : "border-border bg-muted/30 hover:bg-muted/60"}`}>
              <div className="font-semibold">Custom (below)</div>
              <div className="text-xs text-muted-foreground">Personalise every colour</div>
            </button>
          </div>
        </div>

        <div className="card-surface">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl">Custom colours</h2>
            <button className="btn-ghost !py-1.5" onClick={() => { resetCustom(); setPreset("custom"); toast.success("Custom colours reset."); }}>
              <RotateCcw size={14}/> Reset
            </button>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Tweaking any colour below switches you to the custom theme automatically.
          </p>
          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            <ColorField label="Background" value={custom.background} onChange={(v) => { setField("background", v); setPreset("custom"); }}/>
            <ColorField label="Text" value={custom.foreground} onChange={(v) => { setField("foreground", v); setPreset("custom"); }}/>
            <ColorField label="Card surface" value={custom.card} onChange={(v) => { setField("card", v); setPreset("custom"); }}/>
            <ColorField label="Borders" value={custom.border} onChange={(v) => { setField("border", v); setPreset("custom"); }}/>
            <ColorField label="Buttons" value={custom.primary} onChange={(v) => { setField("primary", v); setPreset("custom"); }}/>
            <ColorField label="Button text" value={custom.primaryText} onChange={(v) => { setField("primaryText", v); setPreset("custom"); }}/>
            <ColorField label="Secondary / links" value={custom.secondary} onChange={(v) => { setField("secondary", v); setPreset("custom"); }}/>
            <ColorField label="Accent" value={custom.accent} onChange={(v) => { setField("accent", v); setPreset("custom"); }}/>
            <ColorField label="Icons" value={custom.icon} onChange={(v) => { setField("icon", v); setPreset("custom"); }}/>
          </div>

          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            <button className="btn-primary">Primary button</button>
            <button className="btn-ghost">Secondary button</button>
            <div className="pill">Pill</div>
          </div>

          <div className="mt-4 rounded-xl border border-border p-4">
            <h3 className="font-display text-xl" style={{ color: "hsl(var(--primary))" }}>Live preview</h3>
            <p className="text-sm text-muted-foreground mt-1">This box, icons and buttons reflect your theme in real-time. Crack open Tonight&apos;s Sky to see your picks applied globally.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-10 h-10 rounded-md bg-transparent border border-border cursor-pointer"/>
      <div className="flex-1">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="font-mono text-sm bg-transparent outline-none w-full"/>
      </div>
    </label>
  );
}
