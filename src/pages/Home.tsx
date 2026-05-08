import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Telescope, CloudSun, MapPin, Compass, NotebookPen, Settings as SettingsIcon, ArrowRight, Users, Atom } from "lucide-react";
import AnimatedMoon from "@/components/AnimatedMoon";

export default function Home() {
  return (
    <>
      <section className="container pt-14 pb-12 md:pt-24 md:pb-16 relative">
        <div className="grid lg:grid-cols-[1.15fr,1fr] gap-10 items-center">
          <div>
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pill">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(var(--primary))" }} />
              Sydney · Southern Hemisphere · Beginner
            </motion.span>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mt-5">
              A beginner&apos;s hub for {" "}
              <span className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))" }}>
                visual astronomy
              </span>
              {" "}under the Southern Sky.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-xl mt-5">
              Learn, observe, and share. Guides, quizzes, weather, a light-pollution map, a social feed, and a personal journal — all in one hub.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="mt-7 flex flex-wrap gap-3">
              <Link to="/learn" className="btn-primary"><BookOpen size={18}/> Start learning</Link>
              <Link to="/feed" className="btn-ghost"><Users size={18}/> See the feed</Link>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="mt-8 flex gap-6 flex-wrap">
              <Stat label="Guides" value="20+" />
              <Stat label="Quiz bank" value="230+" />
              <Stat label="Learning topics" value="7" />
              <Stat label="Southern sky" value="Bortle 1-8" />
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
            <AnimatedMoon />
          </motion.div>
        </div>
      </section>

      <section className="container pb-20">
        <div className="flex items-baseline justify-between flex-wrap gap-2 mb-6">
          <h2 className="font-display text-3xl">Everything in one place</h2>
          <Link to="/settings" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5">
            <SettingsIcon size={14}/> Customise theme
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <NavCard to="/learn" title="Learn & Quiz" desc="Categories → topics → guides. Plus a 230+ question quiz bank." icon={<BookOpen size={22}/>} />
          <NavCard to="/feed" title="Activity feed" desc="Posts from other stargazers. Like, comment and share your own." icon={<Users size={22}/>} />
          <NavCard to="/tonight" title="Tonight's Sky" desc="Moon, planets and highlights visible right now from Sydney." icon={<Compass size={22}/>} />
          <NavCard to="/weather" title="Weather" desc="Cloud cover and precipitation for observing spots." icon={<CloudSun size={22}/>} />
          <NavCard to="/light-pollution" title="Light Pollution Map" desc="Zoom to street level. NASA VIIRS heatmap." icon={<MapPin size={22}/>} />
          <NavCard to="/equipment" title="Equipment" desc="Scopes and kit — pros, cons, beginner scores." icon={<Telescope size={22}/>} />
          <NavCard to="/journal" title="Personal journal" desc="Your own observing log, gear and posts." icon={<NotebookPen size={22}/>} />
          <NavCard to="/nerd" title="Nerd Zone" desc="Sky events, news, facts and missions pushing knowledge forward." icon={<Atom size={22}/>} accent />
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

function NavCard({ to, title, desc, icon, accent = false }: { to: string; title: string; desc: string; icon: React.ReactNode; accent?: boolean }) {
  return (
    <Link to={to} className={`card-surface group hover:-translate-y-0.5 transition-transform ${accent ? "ring-1 ring-[hsl(var(--primary))]" : ""}`}>
      <div className="flex items-start justify-between">
        <div className="p-2.5 rounded-lg" style={{ background: "hsl(var(--primary)/0.12)", color: "hsl(var(--icon))" }}>
          {icon}
        </div>
        <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <h3 className="font-display text-xl mt-4">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
    </Link>
  );
}
