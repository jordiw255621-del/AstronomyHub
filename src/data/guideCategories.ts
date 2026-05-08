export interface Guide {
  id: string;
  title: string;
  summary: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  content: { heading: string; body: string }[];
  tips?: string[];
}

export interface GuideTopic {
  id: string;
  title: string;
  description: string;
  icon: string;
  guides: Guide[];
}

export interface GuideCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  topics: GuideTopic[];
}

export const guideCategories: GuideCategory[] = [
  {
    id: "getting-started", title: "Getting Started",
    description: "From your first night out to confident star-hopping.",
    icon: "Sparkles", color: "44 95% 62%",
    topics: [
      { id: "first-night", title: "Your first night", description: "What to do the moment you unbox a scope.", icon: "Moon",
        guides: [
          { id: "setup-dob", title: "Setting up a Dobsonian", summary: "From box to first star — step by step.", duration: "6 min read", level: "Beginner",
            content: [
              { heading: "Unpack everything", body: "Lay out the tube, rocker base, primary mirror cell, secondary mirror holder, and finder. Check for cracks or loose bolts." },
              { heading: "Attach the tube to the base", body: "Most Dobs use two large side bolts with altitude bearings. Loosen the tension knobs until the tube swings freely with gentle pressure." },
              { heading: "Install the finder & eyepiece", body: "The finder slots into its bracket and is aligned during daylight on a distant fence post. Use your lowest-power eyepiece first." },
              { heading: "Let the scope cool", body: "Bring it outside 30–45 minutes before observing. A warm mirror creates air currents that blur everything." },
            ], tips: ["Never transport a Dob vertical — lay it flat and secure the mirror."] },
          { id: "aligning-finder", title: "Aligning your finder scope", summary: "Daylight trick that saves a miserable first night.", duration: "4 min read", level: "Beginner",
            content: [
              { heading: "Pick a distant target", body: "A powerline insulator, tree top or rooftop at least 100 m away — in daylight, safely away from the Sun." },
              { heading: "Centre in the main scope", body: "Use your lowest-power eyepiece to get the target dead centre." },
              { heading: "Adjust finder screws", body: "Leave the main scope fixed. Turn the finder's three adjustment screws until the same target sits in its crosshairs." },
            ] },
        ],
      },
      { id: "star-hopping", title: "Star hopping basics", description: "Navigating the sky without GoTo.", icon: "Compass",
        guides: [
          { id: "hopping-intro", title: "Your first star hop", summary: "Find M42 from Orion's belt in three moves.", duration: "5 min read", level: "Beginner",
            content: [
              { heading: "Locate a bright anchor", body: "Orion's belt — three bright stars in a short line — is visible from Sydney summer through autumn." },
              { heading: "Drop south 1°", body: "Below the belt, an obvious hazy patch is the Orion Nebula (M42). In a finder it's unmistakable." },
              { heading: "Centre and low-power", body: "Use your 25 mm eyepiece first. Fine detail comes from patience, not high power." },
            ] },
          { id: "hopping-tools", title: "Finder charts & planetarium apps", summary: "Stellarium, Sky Safari and printed charts.", duration: "4 min read", level: "Beginner",
            content: [
              { heading: "Stellarium (free, desktop)", body: "Set your location to Sydney. Print finder charts showing 5° circles matching your finder's true field." },
              { heading: "Sky Safari Plus", body: "Best mobile planetarium. Red-light mode preserves dark adaptation." },
              { heading: "Printed charts", body: "A laminated southern-hemisphere planisphere is still the fastest way to learn the sky." },
            ] },
        ] },
      { id: "dark-adapt", title: "Dark adaptation", description: "Your eyes are the most important instrument.", icon: "Eye",
        guides: [
          { id: "dark-adapt-basics", title: "30 minutes to see fainter", summary: "Why red light matters and how to stay dark.", duration: "3 min read", level: "Beginner",
            content: [
              { heading: "The dark-adapted eye", body: "Rod cells take ~30 minutes to reach full sensitivity. A single glance at white light resets the process." },
              { heading: "Red light only", body: "Red wavelengths barely affect rods. Use a red headtorch or a red filter over your phone." },
              { heading: "Averted vision", body: "Look slightly off the target — the sensitive rods sit at the edges of your retina, not the centre." },
            ] },
        ] },
    ],
  },
  {
    id: "observing-techniques", title: "Observing Techniques",
    description: "How to see more, regardless of your scope.",
    icon: "Eye", color: "210 85% 60%",
    topics: [
      { id: "magnification", title: "Magnification & eyepieces", description: "Choosing the right glass.", icon: "Aperture",
        guides: [
          { id: "magnification-math", title: "The magnification formula", summary: "Simple maths that transforms planning.", duration: "3 min read", level: "Beginner",
            content: [
              { heading: "The formula", body: "Magnification = scope focal length ÷ eyepiece focal length. A 1200 mm scope with a 10 mm eyepiece gives 120×." },
              { heading: "Usable max", body: "Under typical Sydney seeing, 1.5× aperture in mm is a realistic max (152 mm × 1.5 = ~220×). Theory allows 2× but air rarely does." },
              { heading: "Sweet spot", body: "50–150× covers 80% of observing. Invest in two or three quality eyepieces instead of a box of cheap ones." },
            ] },
          { id: "eyepiece-sets", title: "Building an eyepiece set", summary: "Three eyepieces that cover everything.", duration: "5 min read", level: "Intermediate",
            content: [
              { heading: "Low-power finder", body: "32 mm Plössl or 24 mm 68° — widest true field, ideal for star hopping and large DSOs." },
              { heading: "Mid-power workhorse", body: "13–15 mm — most time is spent here. Galaxies, planetary nebulae, planets." },
              { heading: "High-power planetary", body: "8 mm + 2× Barlow gives 6 mm and 4 mm equivalents without buying two more eyepieces." },
            ] },
        ] },
      { id: "collimation", title: "Collimation", description: "Mirror alignment is everything.", icon: "Target",
        guides: [
          { id: "collimation-basics", title: "Collimating a Newtonian", summary: "Why it matters and how to do it quickly.", duration: "7 min read", level: "Intermediate",
            content: [
              { heading: "Check with a Cheshire", body: "A Cheshire eyepiece shows the primary clip reflections. If the clips aren't symmetric, collimation is out." },
              { heading: "Adjust the secondary", body: "Rotate and tilt the secondary until you see a concentric reflection of the primary in the Cheshire." },
              { heading: "Tweak the primary", body: "Three thumbscrews behind the primary cell. Small turns, then re-check. Never fully loosen all three at once." },
              { heading: "Star test", body: "Under 200× on a bright star, a slightly defocused diffraction pattern should look like perfect concentric rings." },
            ], tips: ["A laser collimator speeds things up after you know the basics."] },
        ] },
      { id: "seeing-transparency", title: "Seeing vs transparency", description: "Two sky conditions that matter differently.", icon: "CloudSun",
        guides: [
          { id: "seeing-transp", title: "Seeing vs transparency explained", summary: "Why a clear night isn't always a good night.", duration: "4 min read", level: "Intermediate",
            content: [
              { heading: "Seeing", body: "How steady the atmosphere is. Poor seeing blurs planets. The best seeing nights are often hazy, still nights." },
              { heading: "Transparency", body: "How dark and clear the sky is. Great transparency reveals faint galaxies but often comes with windy, unsteady seeing." },
              { heading: "The trade-off", body: "Planets want seeing; deep-sky wants transparency. Match your targets to the conditions." },
            ] },
        ] },
    ],
  },
  {
    id: "deep-sky", title: "Deep Sky",
    description: "Galaxies, nebulae and clusters beyond our solar system.",
    icon: "Sparkles", color: "265 75% 66%",
    topics: [
      { id: "dso-types", title: "Types of deep-sky object", description: "Clusters, nebulae, galaxies — what's what.", icon: "Star",
        guides: [
          { id: "dso-overview", title: "A tour of DSO types", summary: "From stellar nursery to galactic island.", duration: "6 min read", level: "Beginner",
            content: [
              { heading: "Open clusters", body: "Young, loose groups of stars born together. Pleiades, Jewel Box, M7 are showpieces." },
              { heading: "Globular clusters", body: "Ancient, dense balls of 100,000+ stars. Omega Centauri is the crown jewel of the southern sky." },
              { heading: "Emission nebulae", body: "Glowing hydrogen clouds ionised by nearby hot stars. Eta Carinae, Lagoon, Tarantula." },
              { heading: "Planetary nebulae", body: "Dying stars puffing off outer shells. Helix, Ring, Eight-Burst." },
              { heading: "Galaxies", body: "Independent star systems millions of light-years away. Most look like faint smudges; a few show dust lanes and spiral arms." },
            ] },
        ] },
      { id: "filters", title: "Using filters", description: "UHC, OIII and H-alpha — what works, what's marketing.", icon: "Droplet",
        guides: [
          { id: "filters-uhc-oiii", title: "UHC & OIII filters", summary: "The single best upgrade for nebula observing.", duration: "5 min read", level: "Intermediate",
            content: [
              { heading: "What they do", body: "Narrow-band filters pass only the wavelengths emitted by nebulae — dramatically boosting contrast against skyglow." },
              { heading: "UHC", body: "Ultra High Contrast — balanced filter for all emission nebulae. The best first filter." },
              { heading: "OIII", body: "Narrower pass around doubly-ionised oxygen. Spectacular on planetary nebulae and the Veil." },
            ], tips: ["Filters don't help on star clusters or galaxies — they block continuum light."] },
        ] },
      { id: "southern-dso", title: "Southern sky showpieces", description: "What to chase from Sydney's latitude.", icon: "Star",
        guides: [
          { id: "southern-tour", title: "Top 10 DSOs from Sydney", summary: "The sights that make southern skies legendary.", duration: "6 min read", level: "Beginner",
            content: [
              { heading: "Omega Centauri (NGC 5139)", body: "The finest globular cluster in the sky. Resolves into stars in any 6-inch scope from Bortle 4." },
              { heading: "Eta Carinae Nebula (NGC 3372)", body: "A vast star-forming region — naked-eye from dark sites. A UHC filter transforms it." },
              { heading: "Jewel Box (NGC 4755)", body: "A coloured open cluster next to the Southern Cross — red, white and blue stars." },
              { heading: "47 Tucanae (NGC 104)", body: "Second-finest globular. Sits next to the Small Magellanic Cloud." },
              { heading: "Tarantula Nebula (NGC 2070)", body: "Vast emission nebula in the Large Magellanic Cloud — structure rivals Orion." },
              { heading: "M83 (Southern Pinwheel)", body: "A face-on spiral galaxy showing hints of arms at 150×." },
              { heading: "Centaurus A (NGC 5128)", body: "Peculiar galaxy bisected by a dark dust lane. Unmistakable even at low power." },
              { heading: "Lagoon Nebula (M8)", body: "Winter showpiece in Sagittarius — the Milky Way core sits overhead from Sydney." },
              { heading: "Coalsack", body: "Dark nebula silhouetted against the Milky Way, naked-eye beside the Southern Cross." },
              { heading: "NGC 253 & NGC 6744", body: "Bonus pair — faint galaxies that reward dark-sky patience." },
            ] },
        ] },
    ],
  },
  {
    id: "planets-moon", title: "Planets & Moon",
    description: "Solar-system targets — the brightest, easiest wins.",
    icon: "Moon", color: "35 95% 58%",
    topics: [
      { id: "moon", title: "Observing the Moon", description: "Our best-looking neighbour.", icon: "Moon",
        guides: [
          { id: "moon-terminator", title: "Chasing the terminator", summary: "Why the terminator is the best Moon feature.", duration: "4 min read", level: "Beginner",
            content: [
              { heading: "What is the terminator?", body: "The boundary between lit and unlit Moon. At first quarter, shadows make craters 3-D and peaks cast long shadows." },
              { heading: "Best phases", body: "First quarter and last quarter are ideal. Full Moon washes out detail." },
              { heading: "Features to find", body: "Tycho's ray system, Copernicus's terraced walls, Plato, the Alpine Valley, Straight Wall." },
            ] },
        ] },
      { id: "planets", title: "Observing planets", description: "Jupiter, Saturn, Mars, Venus.", icon: "Globe",
        guides: [
          { id: "planet-jupiter", title: "Jupiter & its moons", summary: "Cloud bands, the Great Red Spot and satellite transits.", duration: "5 min read", level: "Beginner",
            content: [
              { heading: "What to expect", body: "Even a 60 mm scope shows the two main equatorial belts. A 6-inch resolves 5+ belts and the Great Red Spot on good nights." },
              { heading: "The Galilean moons", body: "Io, Europa, Ganymede and Callisto form different patterns every hour. Their shadows cross Jupiter's face roughly twice a week." },
              { heading: "Timing the GRS", body: "The Red Spot transits every ~10 hours. Planning apps list transit times." },
            ] },
          { id: "planet-saturn", title: "Saturn's rings & Titan", summary: "The showpiece that makes everyone gasp.", duration: "4 min read", level: "Beginner",
            content: [
              { heading: "Ring system", body: "The Cassini division is visible in 6-inch scopes at 150× in good seeing. Ring tilt varies year to year." },
              { heading: "Titan", body: "Saturn's largest moon at mag 8.5 — visible in any scope, orange-yellow coloured." },
              { heading: "Planning", body: "Saturn is best around opposition (September in 2026) when it rises at sunset." },
            ] },
        ] },
    ],
  },
  {
    id: "astrophoto-intro", title: "Astrophotography Intro",
    description: "From smartphone snaps to dedicated imaging.",
    icon: "Camera", color: "150 65% 48%",
    topics: [
      { id: "smartphone", title: "Smartphone astrophotography", description: "What you can do with zero extra gear.", icon: "Smartphone",
        guides: [
          { id: "smartphone-moon", title: "Photographing the Moon through your eyepiece", summary: "The easiest win — zero extra kit.", duration: "5 min read", level: "Beginner",
            content: [
              { heading: "Setup", body: "Focus the Moon in your eyepiece first. Hold the phone lens up to the eyepiece — a dedicated holder (AU$30) works better." },
              { heading: "Camera settings", body: "Tap to focus, drag exposure down (the Moon is bright). Use Pro mode for manual control if available." },
              { heading: "Shooting", body: "Take 20+ frames. Stack the best in a free tool like AutoStakkert to pull out fine detail." },
            ] },
          { id: "smartphone-milkyway", title: "Milky Way with a tripod", summary: "Long exposures without a tracker.", duration: "5 min read", level: "Beginner",
            content: [
              { heading: "Find a dark site", body: "Bortle 4 or darker (Blackheath, Mudgee). Moon <25% illumination." },
              { heading: "Settings", body: "Manual mode, 15–20 s exposure, ISO 3200, widest aperture (f/1.8–2.8). Focus on infinity." },
              { heading: "Stack", body: "10–20 frames in Sequator (free) for noise reduction." },
            ] },
        ] },
      { id: "eaa", title: "EAA (Electronically Assisted Astronomy)", description: "Live stacking — the middle path.", icon: "Monitor",
        guides: [
          { id: "eaa-intro", title: "What is EAA?", summary: "See DSO colour from your backyard in real time.", duration: "4 min read", level: "Intermediate",
            content: [
              { heading: "The idea", body: "A small camera replaces the eyepiece. Software stacks live exposures every few seconds — noise drops, detail rises." },
              { heading: "Minimum gear", body: "Any scope + ZWO ASI585MC + laptop running SharpCap Pro. AU$800 total." },
              { heading: "What you'll see", body: "Spiral arms, nebula colour and galaxy pairs impossible by eye — from Bortle 7 suburbs." },
            ] },
        ] },
    ],
  },
];
