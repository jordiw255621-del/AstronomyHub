export interface LearnTopic {
  id: string;
  title: string;
  blurb: string;
  icon: string; // lucide name
  sections: { heading: string; body: string }[];
  keyTerms: { term: string; definition: string }[];
}

export const learnTopics: LearnTopic[] = [
  {
    id: "solar-system",
    title: "Solar System Basics",
    blurb: "The Sun, the planets, and everything orbiting in our cosmic backyard.",
    icon: "Sun",
    sections: [
      { heading: "What is the Solar System?", body: "The Solar System is our star (the Sun) plus eight planets, five officially recognised dwarf planets, dozens of moons, and countless asteroids, comets and dust — all gravitationally bound to the Sun." },
      { heading: "Inner vs outer planets", body: "The four inner planets (Mercury, Venus, Earth, Mars) are small, rocky and close to the Sun. The four outer planets (Jupiter, Saturn, Uranus, Neptune) are gas/ice giants beyond the asteroid belt." },
      { heading: "Seeing planets from Sydney", body: "From Sydney, Venus, Jupiter and Saturn are easy naked-eye targets. Mars glows red low in the east/west depending on season. With a 6\" Dobsonian, you'll see Jupiter's cloud bands and four Galilean moons, and Saturn's rings and Titan." },
    ],
    keyTerms: [
      { term: "AU", definition: "Astronomical Unit — the average distance from Earth to the Sun, about 150 million km." },
      { term: "Opposition", definition: "When a planet is directly opposite the Sun from Earth — it rises as the Sun sets and is usually at its best for viewing." },
      { term: "Conjunction", definition: "When two objects appear close together in the sky as seen from Earth." },
      { term: "Retrograde", definition: "The apparent backward motion of a planet as Earth overtakes it in orbit." },
    ],
  },
  {
    id: "moon",
    title: "The Moon",
    blurb: "Our nearest neighbour, the finest beginner target a telescope can show.",
    icon: "Moon",
    sections: [
      { heading: "Phases", body: "The Moon cycles through eight phases every 29.5 days: new, waxing crescent, first quarter, waxing gibbous, full, waning gibbous, last quarter and waning crescent. Phases are caused by the Moon's position relative to Earth and the Sun." },
      { heading: "Best time to observe", body: "Counter-intuitively, a full Moon is the WORST time to observe it — everything is lit head-on and shadows are washed out. The terminator (the line between light and dark) during first/last quarter reveals dramatic crater shadows." },
      { heading: "Features to spot", body: "Start with the maria (dark 'seas'): Tranquillitatis, Serenitatis, Imbrium. Then chase craters Tycho, Copernicus, Plato, and the Apennine mountain range." },
    ],
    keyTerms: [
      { term: "Terminator", definition: "The boundary between the lit and unlit parts of the Moon — where shadows are longest and detail pops." },
      { term: "Mare", definition: "Latin for 'sea' — dark basaltic plains formed by ancient lava flows." },
      { term: "Libration", definition: "The slight wobble that lets us see ~59% of the Moon's surface over time." },
      { term: "Albedo", definition: "How reflective a surface is — the Moon's is about 0.12 (quite dark despite how bright it looks)." },
    ],
  },
  {
    id: "dso",
    title: "Deep Sky Objects (DSOs)",
    blurb: "Galaxies, nebulae and star clusters beyond our Solar System.",
    icon: "Sparkles",
    sections: [
      { heading: "Types of DSO", body: "Open clusters (young, loose), globular clusters (ancient, dense balls of stars), emission nebulae (glowing hydrogen clouds), reflection nebulae, planetary nebulae (dying stars) and galaxies (entire star systems)." },
      { heading: "Southern sky is best", body: "From Sydney you have front-row seats to Omega Centauri (the finest globular in the sky), the Eta Carinae Nebula, the Magellanic Clouds, the Jewel Box, and the centre of the Milky Way high overhead in winter." },
      { heading: "How they look visually", body: "Unlike astrophotos, most DSOs appear as faint grey smudges to the eye. Use averted vision (look slightly off-centre), dark skies, and low-power eyepieces for the best experience." },
    ],
    keyTerms: [
      { term: "Messier catalogue", definition: "A list of 110 bright DSOs catalogued by Charles Messier in the 18th century." },
      { term: "Magnitude", definition: "Brightness scale — lower is brighter. Naked-eye limit is ~6.5 from a dark site." },
      { term: "Averted vision", definition: "Looking slightly off the object so light falls on more sensitive rod cells in your eye." },
      { term: "Bortle scale", definition: "A 1–9 scale rating night-sky darkness. Sydney CBD ≈ 8–9, Blackheath ≈ 4." },
    ],
  },
  {
    id: "constellations",
    title: "Constellations from Sydney",
    blurb: "The patterns and signposts of the Southern sky.",
    icon: "Star",
    sections: [
      { heading: "Southern Cross (Crux)", body: "The most iconic Southern constellation. Use the long axis to find south — extend it 4.5 times from the foot of the cross to reach the South Celestial Pole." },
      { heading: "Pointers & Centaurus", body: "Alpha and Beta Centauri are the 'pointers' to the Southern Cross. Alpha Cen is our nearest stellar system at 4.37 light-years." },
      { heading: "Seasonal highlights", body: "Summer: Orion upside-down, Canis Major, Taurus. Autumn: Leo, Virgo. Winter: Scorpius and Sagittarius towards the galactic centre — spectacular. Spring: Grus, Phoenix, Tucana." },
    ],
    keyTerms: [
      { term: "Asterism", definition: "A recognisable star pattern that isn't an official constellation (e.g. the Saucepan inside Orion)." },
      { term: "Circumpolar", definition: "Stars that never set from your latitude — from Sydney, Crux and the Pointers are effectively circumpolar." },
      { term: "Ecliptic", definition: "The apparent path of the Sun through the sky; the planets stay near it." },
      { term: "Zenith", definition: "The point directly overhead." },
    ],
  },
  {
    id: "dobsonian",
    title: "How to Use a Dobsonian",
    blurb: "The Dobsonian — simple, affordable and the classic beginner scope. Here's how to make yours sing.",
    icon: "Telescope",
    sections: [
      { heading: "Setup and cool down", body: "Set your Dob outside 30–45 minutes before observing so the mirror reaches ambient temperature. A warm mirror creates 'tube currents' that blur everything." },
      { heading: "Finding objects", body: "Use the finder scope or Telrad to align on a bright star near your target, then nudge the scope gently. Dobs use slow, smooth pushes — not big sweeps. With practice, you'll 'star hop' using stars as stepping stones." },
      { heading: "Collimation", body: "Aligning the mirrors (collimation) is the single biggest factor in sharp views. Use a Cheshire eyepiece or laser collimator. Check at the start of each session — it only takes a minute once learned." },
    ],
    keyTerms: [
      { term: "Altazimuth", definition: "A mount that moves up/down (altitude) and left/right (azimuth). Dobsonians use a simple altazimuth rocker." },
      { term: "Collimation", definition: "Aligning the primary and secondary mirrors along the optical axis." },
      { term: "Focal length", definition: "The distance light travels from the mirror to the focal plane. A typical 6-inch Dob is around 1200 mm." },
      { term: "f-ratio", definition: "Focal length divided by aperture. A 152 mm f/8 Dob (1200 mm focal length) ≈ f/7.9 — a great all-rounder." },
    ],
  },
  {
    id: "eyepieces",
    title: "Eyepieces & Accessories",
    blurb: "The glass in your hand changes the universe.",
    icon: "Aperture",
    sections: [
      { heading: "Magnification", body: "Magnification = telescope focal length ÷ eyepiece focal length. A 1200 mm focal length scope with a 25 mm eyepiece gives 1200/25 = 48x. With a 10 mm, 120x. Useful max under typical Sydney seeing is around 180–200x." },
      { heading: "Field of view", body: "Apparent field of view (AFOV) is how wide the eyepiece looks — 50° (Plössl) feels like a porthole, 68–82° feels immersive. True field of view on the sky = AFOV / magnification." },
      { heading: "Exit pupil", body: "Exit pupil = eyepiece focal length ÷ f-ratio. Keep it between about 0.5mm (very high power) and 5–6mm (max low power). Older eyes can't dilate as wide, so don't waste light." },
    ],
    keyTerms: [
      { term: "Plössl", definition: "A 4-element eyepiece design, affordable and sharp, ~50° AFOV." },
      { term: "Barlow", definition: "A lens that multiplies magnification (commonly 2x or 3x)." },
      { term: "Exit pupil", definition: "The cone of light leaving the eyepiece — must match your dark-adapted pupil size." },
      { term: "Parfocal", definition: "Eyepieces that don't require refocusing when swapped." },
    ],
  },
  {
    id: "astrophoto",
    title: "Astrophotography Intro",
    blurb: "A taste of capturing the sky — from smartphone shots to dedicated imaging.",
    icon: "Camera",
    sections: [
      { heading: "Start with what you have", body: "A modern smartphone + a tripod can capture star trails, the Milky Way core and the Moon held to the eyepiece. Don't buy gear until you've pushed the basics." },
      { heading: "The EAA path", body: "Electronically Assisted Astronomy (EAA) uses a small camera to stack short exposures live — brings out DSO colour the eye can't see. Works even from Bortle 6 skies." },
      { heading: "Deep-sky imaging gear", body: "A tracked equatorial mount + small APO refractor + cooled astro camera is the classic rig. Plan for AU$2–5k and a learning curve, but results are stunning." },
    ],
    keyTerms: [
      { term: "Integration", definition: "Total exposure time across many stacked frames." },
      { term: "Guiding", definition: "Small auxiliary scope + camera that corrects mount tracking errors during exposures." },
      { term: "Stacking", definition: "Combining many short exposures to reduce noise and reveal faint detail." },
      { term: "Bias / Dark / Flat frames", definition: "Calibration frames that remove sensor noise, thermal signal, and vignetting/dust." },
    ],
  },
];
