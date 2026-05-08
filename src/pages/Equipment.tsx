import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { equipmentCatalog, EquipmentItem } from "@/data/equipment";
import { cn } from "@/lib/utils";

const categories = ["All", "Telescope", "Eyepiece", "Accessory"] as const;

export default function Equipment() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const items = equipmentCatalog.filter((i) => cat === "All" || i.category === cat);

  return (
    <section className="container py-10 md:py-14">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill">Buying guide</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Telescopes & equipment</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          Different tools for different jobs. Here&apos;s a plain-English breakdown of popular beginner options,
          what they&apos;re good at, where they fall short, and a rough AU price range.
        </p>
      </motion.div>

      <div className="mt-6 flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={cn("px-4 py-2 rounded-lg text-sm font-medium border transition-colors",
              c === cat ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border-[hsl(var(--primary))]"
                        : "bg-muted/40 border-border hover:bg-muted/60")}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {items.map((it) => <Card key={it.id} item={it}/>)}
      </div>
    </section>
  );
}

function Card({ item }: { item: EquipmentItem }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{item.category}</div>
          <h3 className="font-display text-2xl mt-1">{item.name}</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">{item.bestFor}</p>
        </div>
        <div className="text-right">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Beginner score</div>
          <div className="font-display text-xl" style={{ color: "hsl(var(--primary))" }}>{item.beginnerScore}/10</div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        <div className="rounded-xl p-3 border border-[hsl(var(--success)/0.4)] bg-[hsl(var(--success)/0.08)]">
          <div className="text-xs uppercase tracking-widest text-[hsl(var(--success))] font-semibold mb-1">Pros</div>
          <ul className="space-y-1 text-sm">
            {item.pros.map((p) => <li key={p} className="flex gap-2"><Check size={14} className="mt-1 shrink-0 text-[hsl(var(--success))]"/>{p}</li>)}
          </ul>
        </div>
        <div className="rounded-xl p-3 border border-destructive/40 bg-destructive/10">
          <div className="text-xs uppercase tracking-widest text-destructive font-semibold mb-1">Cons</div>
          <ul className="space-y-1 text-sm">
            {item.cons.map((p) => <li key={p} className="flex gap-2"><X size={14} className="mt-1 shrink-0 text-destructive"/>{p}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-3 text-sm">
        <span className="text-muted-foreground">Price range:</span>{" "}
        <span className="font-mono">{item.priceRange}</span>
      </div>
    </motion.div>
  );
}
