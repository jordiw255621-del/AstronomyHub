import { useMemo } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Star, Sparkles } from "lucide-react";
import MoonPhase from "@/components/MoonPhase";

function getSeasonalHighlights(month: number) {
  // Sydney southern hemisphere seasons
  if ([12, 1, 2].includes(month)) {
    return {
      season: "Summer",
      planets: "Jupiter setting early evening (check date) · Venus often bright in west.",
      highlights: [
        { name: "Orion's Sword & M42", note: "The Orion Nebula blazes overhead — pointed 'down' compared to the north." },
        { name: "Pleiades (M45)", note: "Unbelievable in binoculars and at low power." },
        { name: "Large Magellanic Cloud", note: "High in south — hunt the Tarantula Nebula (NGC 2070)." },
        { name: "Sirius", note: "Brightest star in the sky; split it from Canopus." },
      ],
    };
  }
  if ([3, 4, 5].includes(month)) {
    return {
      season: "Autumn",
      planets: "Mars and outer planets well-placed depending on year.",
      highlights: [
        { name: "Omega Centauri", note: "The finest globular cluster in the sky — unmissable." },
        { name: "Carina Nebula", note: "Huge, bright emission nebula — try a UHC filter." },
        { name: "Jewel Box (NGC 4755)", note: "Colourful open cluster tucked beside Crux." },
        { name: "Eta Carinae", note: "A volatile star surrounded by the Homunculus Nebula." },
      ],
    };
  }
  if ([6, 7, 8].includes(month)) {
    return {
      season: "Winter",
      planets: "Saturn and Jupiter dominate evenings; galactic core riches overhead.",
      highlights: [
        { name: "Galactic Core in Sagittarius", note: "Slowly sweep the Teapot with a low-power eyepiece — thousands of stars." },
        { name: "M8 Lagoon & M20 Trifid", note: "Gorgeous nebula pair in a single low-power field." },
        { name: "Scorpius & Antares", note: "Crown jewel of winter nights." },
        { name: "47 Tucanae", note: "Second-finest globular cluster — dense and bright." },
      ],
    };
  }
  return {
    season: "Spring",
    planets: "Evening views of Jupiter/Saturn depending on year.",
    highlights: [
      { name: "Magellanic Clouds", note: "Both Clouds high in the south — dwarf galaxy riches." },
      { name: "Fomalhaut", note: "Bright star in Piscis Austrinus — 'lonely' on the sky." },
      { name: "NGC 253 Sculptor Galaxy", note: "Edge-on spiral, photogenic even visually." },
      { name: "Helix Nebula (NGC 7293)", note: "Large planetary nebula — needs dark skies and an OIII filter." },
    ],
  };
}

export default function TonightSky() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const data = useMemo(() => getSeasonalHighlights(month), [month]);

  const sunRise = "≈ 6:30 am";
  const sunSet = "≈ 7:45 pm";

  return (
    <section className="container py-10 md:py-14">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <span className="pill">Sydney · {data.season}</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">Tonight&apos;s sky</h1>
        <p className="text-muted-foreground max-w-2xl mt-3">
          A quick cheat sheet of what&apos;s up tonight from Sydney based on the current season.
          Pair with the <a href="/weather" className="underline underline-offset-4">Weather page</a> to pick your spot.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[1.3fr,1fr] gap-6 mt-8">
        <div className="space-y-6">
          <div className="card-surface">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sun size={16} style={{ color: "hsl(var(--primary))" }} /> Sunrise {sunRise} · Sunset {sunSet}
            </div>
            <h2 className="font-display text-2xl mt-2">{data.season} highlights</h2>
            <p className="text-muted-foreground mt-1">{data.planets}</p>

            <ul className="mt-5 space-y-3">
              {data.highlights.map((h) => (
                <li key={h.name} className="flex gap-3 items-start">
                  <Sparkles size={18} style={{ color: "hsl(var(--secondary))" }} className="mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">{h.name}</div>
                    <div className="text-sm text-muted-foreground">{h.note}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface">
            <h2 className="font-display text-2xl flex items-center gap-2"><Star size={22} style={{ color: "hsl(var(--primary))" }}/> Beginner's first-night checklist</h2>
            <ol className="mt-4 space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>Cool the Dob outside for 30–45 min before observing.</li>
              <li>Align your Telrad / finder on a distant light or bright star.</li>
              <li>Start with the Moon at low power (25mm) — the terminator pops.</li>
              <li>Then hunt Jupiter or Saturn — look for moons and rings.</li>
              <li>Try one globular (Omega Centauri or 47 Tuc) and one nebula (M42 or Eta Carinae).</li>
              <li>Record what you saw in the Journal — first light matters.</li>
            </ol>
          </div>
        </div>

        <div className="space-y-6">
          <MoonPhase />
          <div className="card-surface">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">What a 6-inch scope can show</div>
            <h3 className="font-display text-2xl mt-1" style={{ color: "hsl(var(--primary))" }}>A lot, honestly.</h3>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li className="flex items-center gap-2"><Moon size={14}/> Lunar craters down to ~2 km across</li>
              <li className="flex items-center gap-2"><Star size={14}/> Jupiter cloud bands & 4 Galilean moons</li>
              <li className="flex items-center gap-2"><Star size={14}/> Saturn's rings & Cassini division</li>
              <li className="flex items-center gap-2"><Sparkles size={14}/> Bright Messier/NGC DSOs as grey smudges to detailed shapes</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
