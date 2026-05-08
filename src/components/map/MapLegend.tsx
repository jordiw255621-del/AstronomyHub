import { lutGradientCSS } from "@/lib/lutGradient";

export default function MapLegend({ embedded = false }: { embedded?: boolean }) {
  return (
    <div
      className={embedded ? "" : "rounded-xl p-3 shadow-2xl border border-border"}
      style={embedded ? {} : { background: "hsl(var(--card) / 0.94)", minWidth: 260, backdropFilter: "blur(12px)" }}
    >
      <div className="text-[11px] uppercase tracking-widest text-muted-foreground mb-1.5 font-semibold">
        Sky brightness
      </div>
      <div
        className="h-3 w-full rounded-md border border-border/60"
        style={{ background: lutGradientCSS() }}
      />
      <div className="flex items-center justify-between text-[10px] text-muted-foreground mt-1.5">
        <span>22.0 mag/arcsec² <span className="opacity-70">(Dark)</span></span>
        <span>&lt;17.5 mag/arcsec² <span className="opacity-70">(City)</span></span>
      </div>
    </div>
  );
}
