import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Newspaper, Telescope, BookOpen, Zap, Rocket, Satellite, Atom } from "lucide-react";
import { skyEvents } from "@/data/skyEvents";
import { astronomyNews } from "@/data/astronomyNews";
import { cn } from "@/lib/utils";

type Tab = "events" | "news" | "facts" | "missions";

const facts = [
  { title: "The Milky Way is on a collision course with Andromeda", body: "In ~4.5 billion years the two galaxies will merge into a new elliptical sometimes called 'Milkomeda'. Individual stars almost never collide — galaxies are mostly empty space." },
  { title: "Saturn would float in water", body: "Its bulk density is 0.687 g/cm³ — less than water's 1.0. A big enough bathtub and it'd bob." },
  { title: "A day on Venus is longer than its year", body: "Venus rotates on its axis in 243 Earth days but orbits the Sun in 225. It also spins backwards relative to almost every other planet." },
  { title: "The Great Red Spot is shrinking", body: "In the late 1800s it was ~40,000 km across — today about 16,500 km. Amateur scopes tracked the change over 150 years." },
  { title: "There are more stars than grains of sand on Earth", body: "Estimates put observable-universe stars at ~10²⁴. Earth's sand grains are ~7×10¹⁸. Not even close." },
  { title: "Neutron stars are the densest stable objects known", body: "A sugar cube of neutron-star material weighs ~1 billion tonnes. A teaspoon contains more mass than all of humanity." },
  { title: "You can't hear sound in space — but space isn't silent", body: "Plasma oscillations produce 'sounds'. The Perseus cluster's central black hole emits a B-flat 57 octaves below middle C." },
  { title: "The observable universe is ~93 billion light-years across", body: "Larger than 13.8 billion × c because space itself has expanded since the Big Bang." },
  { title: "Jupiter protects Earth from comets", body: "Its mass redirects or absorbs inbound objects. Shoemaker-Levy 9 (1994) is the most famous case." },
  { title: "Supermassive black holes are at the centre of nearly every galaxy", body: "Our Milky Way's Sgr A* is ~4.15 million solar masses. It feeds quietly compared to active galactic nuclei." },
  { title: "A single teaspoon of a white dwarf weighs 5 tonnes", body: "White dwarfs are degenerate stellar remnants roughly Earth-sized but with the Sun's mass packed inside." },
  { title: "Gamma-ray bursts are the most energetic events we see", body: "A single GRB can release as much energy in seconds as the Sun will over its entire 10-billion-year life." },
];

const missions = [
  { name: "James Webb Space Telescope (JWST)", agency: "NASA / ESA / CSA", status: "Active", description: "6.5 m infrared observatory at L2. Studies exoplanet atmospheres, earliest galaxies, and forming stars." },
  { name: "Parker Solar Probe", agency: "NASA", status: "Active", description: "Closest-ever approach to the Sun — into the corona. Measures solar wind origins and magnetic reconnection." },
  { name: "Artemis III", agency: "NASA", status: "Planned 2027", description: "First crewed Moon landing since 1972 — south-pole region with SpaceX Starship HLS." },
  { name: "Europa Clipper", agency: "NASA", status: "In cruise", description: "Launched 2024, arriving at Jupiter 2030. Will map Europa's icy shell and subsurface ocean from 50 flybys." },
  { name: "Tianwen-2", agency: "CNSA", status: "Active", description: "Sample-return mission to near-Earth asteroid 2016 HO3 (Kamoʻoalewa), launched 2025." },
  { name: "Habitable Worlds Observatory (HWO)", agency: "NASA", status: "Design phase", description: "6 m UV/optical flagship to directly image Earth-like exoplanets. Launch ~2040." },
  { name: "Vera C. Rubin Observatory / LSST", agency: "NSF / DOE", status: "Early science", description: "Ground-based 8.4 m in Chile imaging the entire southern sky every 3 nights for 10 years." },
  { name: "Chang'e 7", agency: "CNSA", status: "Active", description: "China's lunar south-pole lander with a hopper for permanently-shadowed crater exploration." },
  { name: "Psyche", agency: "NASA", status: "In cruise", description: "Orbiting the metallic asteroid 16 Psyche in 2029 — a possible exposed planetary core." },
  { name: "Dragonfly", agency: "NASA", status: "Planned 2028", description: "Nuclear-powered octocopter that will fly across Titan, sampling organic-rich terrain." },
];

const categoryIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  meteor: Zap, eclipse: Satellite, planet: Rocket, moon: Atom,
  occultation: Satellite, comet: Rocket, opposition: Satellite,
  discovery: BookOpen, mission: Rocket, research: Atom, observation: Telescope, technology: Satellite,
};

export default function NerdZone() {
  const [tab, setTab] = useState<Tab>("events");

  return (
    <section className="container py-8 md:py-12">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill"><Atom size={12} /> Nerd Zone</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">The deep end.</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          Upcoming sky events, fresh astronomy news, mind-warping facts, and the missions pushing our knowledge forward.
        </p>
      </motion.div>

      <div className="mt-8 flex flex-wrap gap-2">
        {([
          ["events", "Sky events", Calendar, skyEvents.length],
          ["news", "News", Newspaper, astronomyNews.length],
          ["facts", "Mind-blowers", BookOpen, facts.length],
          ["missions", "Missions", Rocket, missions.length],
        ] as const).map(([id, label, Icon, count]) => (
          <button key={id} onClick={() => setTab(id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors",
              tab === id
                ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border-[hsl(var(--primary))]"
                : "bg-muted/30 border-border hover:bg-muted/60"
            )}>
            <Icon size={16} /> {label} <span className="opacity-70">({count})</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {tab === "events" && skyEvents.map(e => {
          const Icon = categoryIcons[e.type] || Calendar;
          return (
            <motion.div key={e.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg shrink-0" style={{ background: "hsl(var(--primary)/0.12)", color: "hsl(var(--icon))" }}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{e.dateLabel} · {e.type}</div>
                  <h3 className="font-display text-xl mt-1">{e.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{e.description}</p>
                  <div className="mt-3 rounded-lg p-3 bg-muted/40 border border-border text-sm">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">How to see it · </span>{e.visibility}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {tab === "news" && astronomyNews.map(n => {
          const Icon = categoryIcons[n.category] || Newspaper;
          return (
            <motion.article key={n.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <Icon size={14} /> {n.category} · {n.dateLabel} · <b>{n.source}</b>
              </div>
              <h3 className="font-display text-xl mt-2">{n.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{n.summary}</p>
            </motion.article>
          );
        })}

        {tab === "facts" && facts.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Mind-blower #{i + 1}</div>
            <h3 className="font-display text-xl mt-1">{f.title}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{f.body}</p>
          </motion.div>
        ))}

        {tab === "missions" && missions.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-surface">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{m.agency}</div>
                <h3 className="font-display text-xl mt-1">{m.name}</h3>
              </div>
              <span className="pill" style={{ color: "hsl(var(--primary))" }}>{m.status}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{m.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
