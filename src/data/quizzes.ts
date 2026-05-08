export type QuizQuestion =
  | {
      type: "mc";
      q: string;
      choices: string[];
      answer: number; // index
      explain: string;
    }
  | {
      type: "match";
      q: string;
      pairs: { left: string; right: string }[]; // user drags right onto left
      explain: string;
    }
  | {
      type: "order";
      q: string;
      items: string[]; // correct order
      explain: string;
    };

export interface QuizBank {
  topicId: string;
  title: string;
  questions: QuizQuestion[];
}

// Helpers to reduce boilerplate for MC
const mc = (q: string, choices: string[], answer: number, explain: string): QuizQuestion => ({ type: "mc", q, choices, answer, explain });
const match = (q: string, pairs: { left: string; right: string }[], explain: string): QuizQuestion => ({ type: "match", q, pairs, explain });
const order = (q: string, items: string[], explain: string): QuizQuestion => ({ type: "order", q, items, explain });

const solarSystem: QuizQuestion[] = [
  mc("How many planets are officially in our Solar System?", ["7", "8", "9", "10"], 1, "Pluto was reclassified as a dwarf planet in 2006, leaving 8 official planets."),
  mc("Which planet is closest to the Sun?", ["Venus", "Mercury", "Earth", "Mars"], 1, "Mercury orbits the Sun at just 0.39 AU and completes a year every 88 Earth days."),
  mc("Which planet has the most moons?", ["Jupiter", "Saturn", "Uranus", "Neptune"], 1, "Saturn currently leads with 146 confirmed moons (as of recent counts)."),
  mc("What is an Astronomical Unit (AU)?", ["Earth–Moon distance", "Earth–Sun distance", "Sun–Pluto distance", "One light-year"], 1, "1 AU ≈ 149.6 million km — the average Earth–Sun distance."),
  mc("Jupiter's 'Great Red Spot' is...", ["A volcano", "A giant storm", "A moon shadow", "A dust cloud"], 1, "It's a persistent anticyclonic storm that's lasted at least 350 years."),
  mc("Which is the largest planet?", ["Saturn", "Neptune", "Jupiter", "Uranus"], 2, "Jupiter's diameter is about 11 Earths across — ~139,820 km."),
  mc("Saturn is best known for its...", ["Storms", "Rings", "Heat", "Volcanoes"], 1, "Saturn's rings are made of water ice chunks, from grains to house-sized."),
  mc("What force keeps planets in orbit?", ["Magnetism", "Gravity", "Friction", "Inertia alone"], 1, "Gravity from the Sun provides the centripetal force for planetary orbits."),
  mc("Which planet is famously tilted on its side?", ["Jupiter", "Uranus", "Mars", "Mercury"], 1, "Uranus rotates at about 98° from its orbital plane — likely from an ancient collision."),
  mc("A planet at opposition is...", ["Behind the Sun", "Close to the Sun", "Opposite the Sun from Earth", "Rising at noon"], 2, "At opposition the planet rises as the Sun sets — usually best for viewing."),
  mc("Earth's atmosphere is mostly...", ["Oxygen", "Hydrogen", "Nitrogen", "Carbon dioxide"], 2, "About 78% nitrogen, 21% oxygen, 1% argon/trace gases."),
  mc("Mars appears red because of...", ["Iron oxide (rust) dust", "Hot lava", "Red clouds", "Distance"], 0, "Iron oxide on the surface gives Mars its rusty colour."),
  mc("Venus's atmosphere is mostly...", ["Nitrogen", "Oxygen", "Carbon dioxide", "Methane"], 2, "Venus has a 96% CO₂ atmosphere — a runaway greenhouse effect."),
  mc("Which belt lies between Mars and Jupiter?", ["Kuiper belt", "Oort cloud", "Asteroid belt", "Van Allen belt"], 2, "The asteroid belt contains Ceres and millions of smaller bodies."),
  mc("A year on Neptune lasts about...", ["1 Earth year", "12 Earth years", "165 Earth years", "1,000 Earth years"], 2, "Neptune's orbital period is ~164.8 Earth years."),
  mc("What causes Earth's seasons?", ["Distance from Sun", "Axial tilt", "Moon's pull", "Solar activity"], 1, "Earth's 23.5° axial tilt means hemispheres receive differing solar energy across the year."),
  mc("What are Jupiter's four largest moons called?", ["Titan moons", "Galilean moons", "Inner moons", "Ring moons"], 1, "Io, Europa, Ganymede and Callisto — discovered by Galileo in 1610."),
  mc("Which planet spins backwards (retrograde)?", ["Mars", "Venus", "Mercury", "Saturn"], 1, "Venus rotates clockwise as viewed from above its north pole — opposite to most planets."),
  mc("Saturn's largest moon is...", ["Europa", "Titan", "Triton", "Enceladus"], 1, "Titan is the second-largest moon in the Solar System and has a thick atmosphere."),
  mc("What is a comet's tail made of?", ["Smoke", "Gas and dust", "Iron", "Water vapour only"], 1, "Sunlight and the solar wind push gas and dust off the comet, forming two tails."),
  mc("The Kuiper Belt lies...", ["Inside Mars' orbit", "Between Mars and Jupiter", "Beyond Neptune", "Outside the Milky Way"], 2, "The Kuiper Belt is a ring of icy bodies beyond Neptune. Pluto lives there."),
  mc("Which inner planet has no moons?", ["Earth", "Mars", "Venus", "Mercury"], 2, "Mercury and Venus have no moons; Mars has two tiny ones (Phobos & Deimos)."),
  mc("The Sun is a type of...", ["Red giant", "Blue supergiant", "G-type main-sequence star", "White dwarf"], 2, "The Sun is a G2V yellow main-sequence star, about 4.6 billion years old."),
  mc("Light from the Sun reaches Earth in about...", ["8 seconds", "8 minutes", "80 minutes", "1 hour"], 1, "~8 minutes 20 seconds at 1 AU."),
  mc("Which dwarf planet is largest by known diameter?", ["Pluto", "Eris", "Ceres", "Haumea"], 1, "Eris is slightly smaller in radius than Pluto but more massive; Pluto is the largest by volume. (Eris is a close second and once thought larger — updated measurements put Pluto marginally bigger.)"),
  mc("What is the Oort Cloud?", ["A nebula near the Sun", "An icy shell of comets at the edge of the Solar System", "Another name for the asteroid belt", "Dust around Saturn"], 1, "A theorised spherical shell of icy bodies up to ~100,000 AU from the Sun."),
  mc("What keeps the Sun from collapsing?", ["Magnetic fields", "Hydrostatic equilibrium between gravity and fusion pressure", "Rotation", "Orbit of planets"], 1, "Inward gravity balances outward radiation pressure from fusion in the core."),
  mc("Solar flares are...", ["Pieces of sun breaking off", "Sudden releases of magnetic energy from the Sun", "Aurorae", "Sunspot shadows"], 1, "Magnetic reconnection events can eject huge amounts of charged particles."),
  mc("Which phenomenon can cause auroras on Earth?", ["Meteor showers", "Solar wind interacting with our magnetic field", "Moon phases", "Planetary alignment"], 1, "Charged solar particles excite atmospheric atoms, which glow."),
  mc("What is the habitable zone?", ["Near a star where liquid water can exist on a planet's surface", "The asteroid belt", "The Moon's orbit", "The Kuiper Belt"], 0, "Also called the 'Goldilocks zone' — not too hot, not too cold for liquid water."),
  match("Match each planet to its defining feature", [
    { left: "Mercury", right: "No atmosphere, extreme temps" },
    { left: "Mars", right: "Rusty iron-oxide surface" },
    { left: "Jupiter", right: "Great Red Spot" },
    { left: "Saturn", right: "Spectacular ring system" },
  ], "Each planet has a signature — these help you remember them at a glance."),
  order("Order the inner planets from the Sun outward", ["Mercury", "Venus", "Earth", "Mars"], "Mercury → Venus → Earth → Mars. Remember: My Very Excited Mother."),
  order("Order the outer planets from the Sun outward", ["Jupiter", "Saturn", "Uranus", "Neptune"], "Jupiter → Saturn → Uranus → Neptune."),
  mc("A solar eclipse occurs when...", ["Earth is between Sun and Moon", "Moon is between Sun and Earth", "Sun is between Earth and Moon", "Moon enters Earth's shadow"], 1, "The Moon blocks the Sun for observers on Earth. Never look directly without proper solar filters."),
  mc("A lunar eclipse occurs when...", ["Earth is between Sun and Moon", "Moon is between Sun and Earth", "Sun is between Earth and Moon", "Moon enters Saturn's shadow"], 0, "Earth's shadow falls on the Moon — safe to view with any telescope."),
  mc("The gas giants' atmospheres are primarily...", ["Nitrogen and oxygen", "Hydrogen and helium", "Methane and ammonia", "Water vapour"], 1, "Like the Sun, gas giants are mostly H₂ and He with traces of other molecules."),
  mc("What shape are planetary orbits?", ["Perfect circles", "Ellipses", "Spirals", "Parabolas"], 1, "Kepler's First Law — orbits are ellipses with the Sun at one focus."),
  mc("What is the Sun's core temperature roughly?", ["6,000 K", "100,000 K", "1.5 million K", "15 million K"], 3, "~15 million K — hot enough for hydrogen fusion."),
  mc("Which feature is visible on the Sun in white light?", ["Nebulae", "Sunspots", "Auroras", "Black holes"], 1, "Sunspots are cooler magnetic regions — only view with a proper solar filter."),
  mc("Pluto was reclassified in what year?", ["1995", "2001", "2006", "2012"], 2, "The IAU adopted the new 'dwarf planet' definition in 2006."),
  mc("The heliosphere is...", ["The Sun's surface", "A bubble of solar wind around the Solar System", "The corona", "Saturn's rings"], 1, "It protects the Solar System from much of the interstellar medium."),
  mc("Which planet has the fastest winds in the Solar System?", ["Jupiter", "Saturn", "Neptune", "Mars"], 2, "Neptune's winds reach 2,100 km/h — the strongest measured."),
  mc("Europa is famous because...", ["It has liquid water under its ice", "It's the biggest moon", "It has rings", "It's rocky and dead"], 0, "Europa likely hosts a subsurface ocean — a top target in the search for life."),
  mc("Which spacecraft returned the first close-up images of Pluto?", ["Voyager 1", "New Horizons", "Cassini", "Juno"], 1, "New Horizons flew by Pluto in July 2015."),
  mc("Olympus Mons, the largest volcano, is on...", ["Venus", "Mars", "Io", "The Moon"], 1, "Olympus Mons on Mars is ~22 km tall — about 2.5× Mount Everest."),
  mc("Which planet has the longest day (single rotation)?", ["Mercury", "Venus", "Jupiter", "Mars"], 1, "Venus's day (243 Earth days) is longer than its year (225 Earth days)."),
  mc("The boundary of the Solar System is loosely defined as...", ["Mars' orbit", "The heliopause", "Jupiter's orbit", "The Moon's orbit"], 1, "The heliopause is where the solar wind meets the interstellar medium (~120 AU)."),
  mc("What is a dwarf planet?", ["A small planet with no moons", "A round object orbiting the Sun that hasn't cleared its orbit", "A moon of a planet", "A failed star"], 1, "Must orbit the Sun, be round, but not have cleared its orbital neighbourhood."),
  mc("Which moon has active geysers of water ice?", ["Titan", "Enceladus", "Callisto", "Phobos"], 1, "Saturn's Enceladus ejects plumes of water ice from its south polar region."),
  mc("Roughly how old is the Solar System?", ["500 million years", "1 billion years", "4.6 billion years", "13.8 billion years"], 2, "~4.6 billion years, based on meteorite dating."),
];

const moon: QuizQuestion[] = [
  mc("How long is one lunar cycle (synodic month)?", ["7 days", "14 days", "29.5 days", "365 days"], 2, "~29.53 days between successive new moons."),
  mc("Which phase is best for observing lunar craters in detail?", ["Full Moon", "New Moon", "First or Last Quarter", "Waning Crescent"], 2, "Shadows along the terminator reveal crater relief beautifully."),
  mc("The terminator is...", ["The Moon's core", "The line between lit and unlit areas", "The dark side of the Moon", "A large crater"], 1, "Best place to observe — long shadows pop detail."),
  mc("Why do we always see the same face of the Moon?", ["Earth pulls it still", "Tidal locking", "It's flat", "It's stationary"], 1, "Tidal locking: rotation period = orbital period ≈ 27.3 days."),
  mc("Dark lunar 'seas' are called...", ["Craters", "Maria", "Rilles", "Highlands"], 1, "Maria (singular mare) are basaltic plains — from Latin for 'sea'."),
  mc("The largest crater visible near the Moon's terminator that stands out is often...", ["Mare Crisium", "Tycho", "Copernicus", "Plato"], 2, "Copernicus — 93 km wide with striking ray system."),
  mc("A 'supermoon' is when...", ["The Moon is blue", "Full Moon occurs near lunar perigee", "Two full moons in a month", "The Moon is at apogee"], 1, "Perigee = closest to Earth; the Moon appears ~14% larger."),
  mc("A 'blue moon' traditionally refers to...", ["A second full Moon in a calendar month", "A Moon at apogee", "A total lunar eclipse", "The Moon turning blue from dust"], 0, "Modern definition; the original meaning was the 3rd of 4 full moons in a season."),
  mc("How old are most of the visible lunar craters?", ["A few years", "Millions of years", "Billions of years", "Hours old"], 2, "Most large craters date from the Late Heavy Bombardment ~3.8–4.1 Gyr ago."),
  mc("The Moon's gravity is about how much of Earth's?", ["Equal", "1/2", "1/6", "1/100"], 2, "About 1.62 m/s² vs Earth's 9.81 m/s² — ~16.6%."),
  mc("Mare Tranquillitatis is famous because...", ["Apollo 11 landed there", "It's the largest mare", "It has water", "Galileo named it"], 0, "Armstrong and Aldrin landed in the Sea of Tranquillity on 20 July 1969."),
  mc("A crescent Moon setting in the west means you're viewing...", ["Waxing crescent", "Waning crescent", "Gibbous phase", "New Moon"], 0, "Waxing crescents are visible after sunset; waning crescents rise before dawn."),
  mc("Earthshine on the Moon is...", ["Light reflected from Earth illuminating the dark limb", "A meteor strike", "Atmospheric glow", "A satellite flash"], 0, "Earthshine ('da Vinci glow') lights up the unlit portion softly."),
  mc("The Moon's diameter is roughly...", ["500 km", "3,474 km", "12,756 km", "100,000 km"], 1, "About 3,474 km — roughly 27% of Earth's diameter."),
  mc("Why are lunar eclipses only at Full Moon?", ["Earth blocks the Sun only when Sun, Earth and Moon are aligned with Moon opposite Sun", "Full Moon is brightest", "The Moon is closer", "Random chance"], 0, "Alignment requires the Full Moon phase."),
  mc("The 'rays' around crater Tycho are...", ["Lava flows", "Ejecta blasted out during impact", "Cracks", "Shadows"], 1, "Tycho is ~108 Myr old — young, so rays are still bright."),
  mc("What is libration?", ["A lunar earthquake", "Small oscillations that let us see ~59% of the Moon over time", "A type of crater", "Moon's rotation"], 1, "Orbital eccentricity and axial tilt cause libration."),
  mc("Which eyepiece is best for full-Moon viewing with a 6\" Dob?", ["Longer focal length (e.g. 25mm)", "Shortest focal length possible", "Any with filter", "Barlowed 4mm"], 0, "Low power fits the whole Moon and keeps glare manageable; a Moon filter helps too."),
  mc("Lunar 'X' and 'V' features appear...", ["Any time", "Near first-quarter terminator briefly", "Only at Full Moon", "During eclipses"], 1, "Illuminated ridges form X/V shapes for a few hours around first quarter."),
  mc("The far side of the Moon...", ["Is always dark", "Faces away from Earth and has fewer maria", "Has no craters", "Faces the Sun"], 1, "Both sides get equal sunlight; far side has thicker crust, fewer maria."),
  mc("What colour filter can improve lunar detail?", ["Red", "Yellow or neutral-density Moon filter", "Blue-only", "None"], 1, "Yellow/ND filters reduce glare and boost contrast; some prefer polarising filters."),
  mc("Occultation of a star by the Moon means...", ["Star disappears behind the Moon", "Star brightens", "Moon catches fire", "Nothing visible"], 0, "The Moon passes in front of the star — rapid disappearance and reappearance."),
  mc("The Apennines are...", ["A sea", "A lunar mountain range near Mare Imbrium", "A crater", "A rille"], 1, "Montes Apenninus — formed by the Imbrium impact."),
  mc("Rilles are...", ["Craters", "Long, narrow lunar valleys or channels", "Mountains", "Rays"], 1, "Some are collapsed lava tubes; Hadley Rille was visited by Apollo 15."),
  mc("Apollo 11 landed in...", ["1961", "1965", "1969", "1972"], 2, "20 July 1969."),
  order("Order the Moon phases starting from New Moon (waxing)", ["New", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full"], "The first half of the cycle brightens from New to Full."),
  order("Order from Full Moon back to New", ["Full", "Waning Gibbous", "Last Quarter", "Waning Crescent", "New"], "The Moon dims from Full back to New over ~14.8 days."),
  match("Match the feature to its type", [
    { left: "Tycho", right: "Young impact crater with rays" },
    { left: "Mare Imbrium", right: "Large basaltic plain" },
    { left: "Montes Apenninus", right: "Mountain range" },
    { left: "Hadley Rille", right: "Collapsed lava channel" },
  ], "These are must-know features for any beginner Moon observer."),
  mc("Albedo is...", ["Colour", "Reflectivity of a surface", "Distance", "Gravity"], 1, "The Moon's albedo is ~0.12 — fairly dark, like worn asphalt."),
  mc("The Moon is slowly...", ["Approaching Earth", "Moving away from Earth at ~3.8 cm/year", "Stationary", "Stopping rotation"], 1, "Tidal interactions transfer angular momentum from Earth to the Moon."),
];

const dso: QuizQuestion[] = [
  mc("Messier 31 is also known as...", ["Orion Nebula", "Andromeda Galaxy", "Pleiades", "Omega Centauri"], 1, "The Andromeda Galaxy — our nearest large spiral, 2.5 million light-years away."),
  mc("Omega Centauri is a...", ["Spiral galaxy", "Globular cluster", "Emission nebula", "Open cluster"], 1, "The largest and brightest globular cluster in the sky — best from southern skies."),
  mc("The Pleiades (M45) is a...", ["Open cluster", "Globular cluster", "Planetary nebula", "Galaxy"], 0, "A young open cluster in Taurus — stunning even in binoculars."),
  mc("The Orion Nebula (M42) is a...", ["Planetary nebula", "Emission nebula", "Dark nebula only", "Star cluster"], 1, "A stellar nursery where new stars are forming; glows with H-alpha."),
  mc("The Bortle scale rates...", ["Telescope quality", "Sky darkness", "Atmospheric seeing", "Moon phases"], 1, "1 = pristine dark sky, 9 = inner-city."),
  mc("Averted vision works because...", ["Your eye has rods away from the fovea that are more sensitive in low light", "You blink more", "It cools your eye", "Mirrors invert image"], 0, "Rods dominate off-axis vision and detect faint light better than cones."),
  mc("The Magellanic Clouds are...", ["Two dwarf galaxies visible from southern hemisphere", "Two comets", "Two Milky Way arms", "Reflection nebulae"], 0, "The LMC and SMC are satellite galaxies of the Milky Way — naked-eye easy from Sydney."),
  mc("A planetary nebula is...", ["A planet-shaped asteroid", "The expanding shell of a dying Sun-like star", "A young star", "A cluster"], 1, "Named because early astronomers thought they looked planet-like; actually shell of gas ejected at a star's death."),
  mc("The 'Coalsack' in Crux is a...", ["Globular cluster", "Dark nebula", "Planetary nebula", "Open cluster"], 1, "A famous naked-eye dark dust cloud silhouetted against the Milky Way."),
  mc("What type of galaxy is the Milky Way?", ["Elliptical", "Barred spiral", "Irregular", "Lenticular"], 1, "A barred spiral galaxy with 4 major arms and ~200 billion stars."),
  mc("The Eta Carinae Nebula is famous from the southern sky because...", ["It's one of the largest, brightest emission nebulae in the sky", "It's a galaxy", "It's a single star", "It's a comet"], 0, "NGC 3372 is an enormous stellar nursery with a notoriously unstable star."),
  mc("The Jewel Box (NGC 4755) is...", ["A globular cluster", "A colourful open cluster in Crux", "A galaxy", "A supernova remnant"], 1, "Named for its striking mix of red and blue stars."),
  mc("A galaxy's 'redshift' tells us...", ["Its colour", "It's moving away (in an expanding universe)", "It's hot", "Its magnetism"], 1, "Hubble's discovery: distant galaxies are receding; redshift scales with distance."),
  mc("The Large Magellanic Cloud is about how far away?", ["400 ly", "160,000 ly", "2.5 million ly", "50 million ly"], 1, "About 160,000 light-years."),
  mc("A globular cluster is...", ["Young, loose", "Ancient, densely packed ball of stars", "A galaxy", "A nebula"], 1, "Hundreds of thousands of old stars orbiting a galaxy's halo."),
  mc("Which of these is NOT a deep-sky object?", ["Nebula", "Galaxy", "Comet", "Star cluster"], 2, "Comets are Solar System objects; DSOs are outside it."),
  mc("Magnitude 6 stars are...", ["Brightest in the sky", "The faintest naked-eye stars from a dark site", "Invisible", "The Sun"], 1, "Naked-eye limit is ~mag 6.5 from pristine skies; much less in the city."),
  mc("The Southern Pinwheel (M83) is a...", ["Globular", "Face-on barred spiral galaxy", "Open cluster", "Nebula"], 1, "A beautiful spiral in Hydra, visible from southern skies."),
  mc("The 47 Tucanae cluster is a...", ["Open cluster", "Globular cluster", "Planetary nebula", "Galaxy"], 1, "Second-brightest globular cluster after Omega Centauri — a southern treasure."),
  mc("Which filter pulls emission nebulae out of light pollution?", ["UV", "Neutral density", "UHC/OIII", "Polarising"], 2, "UHC or OIII narrowband filters boost nebular contrast dramatically."),
  mc("'Starhopping' is...", ["Moving between galaxies", "Using recognisable stars to navigate to faint targets", "Switching eyepieces", "Tracking mount errors"], 1, "Classic Dobsonian technique: pattern-match from a bright anchor star."),
  mc("A light-year is...", ["A unit of time", "A unit of distance (~9.46 trillion km)", "A unit of brightness", "The speed of light"], 1, "Distance light travels in one year."),
  mc("The Virgo Cluster is...", ["A star cluster in the Milky Way", "A cluster of galaxies", "A planetary system", "A nebula"], 1, "Our nearest large galaxy cluster at ~54 million light-years."),
  mc("NGC stands for...", ["New General Catalogue", "Next Galaxy Cluster", "Northern Galactic Core", "National Group Catalog"], 0, "Dreyer's 1888 catalogue of 7,840 deep-sky objects."),
  mc("The Tarantula Nebula is located in...", ["Milky Way", "Andromeda", "Large Magellanic Cloud", "Small Magellanic Cloud"], 2, "30 Doradus — the largest-known active starburst region in the Local Group."),
  mc("'Integrated magnitude' of a galaxy means...", ["The total light if all concentrated in a point", "Surface brightness", "Apparent star magnitude", "Absolute magnitude"], 0, "Useful but can mislead — low surface brightness galaxies can be hard even if mag looks bright."),
  match("Match the object to its type", [
    { left: "M42", right: "Emission nebula" },
    { left: "M45", right: "Open cluster" },
    { left: "47 Tuc", right: "Globular cluster" },
    { left: "M31", right: "Spiral galaxy" },
  ], "Learn these four and you know the major DSO categories."),
  order("Order these objects by distance from Earth (closest first)", ["M45 Pleiades", "Orion Nebula", "Omega Centauri", "Andromeda M31"], "~444 ly → ~1,344 ly → ~17,700 ly → ~2.5 Mly."),
  mc("What is a supernova remnant?", ["Leftover gas and dust from a star's explosion", "A new star", "A comet tail", "A black hole"], 0, "Expanding shell of material from a supernova — e.g. the Crab Nebula."),
  mc("The Milky Way galactic centre lies in the direction of...", ["Crux", "Sagittarius", "Orion", "Scorpius"], 1, "The centre is ~27,000 ly away in Sagittarius — riches overhead in winter from Sydney."),
];

const constellations: QuizQuestion[] = [
  mc("The brightest star of the Southern Cross is...", ["Alpha Centauri", "Acrux", "Hadar", "Canopus"], 1, "Acrux (Alpha Crucis) is a multiple star system ~321 ly away."),
  mc("The Pointers are...", ["Alpha and Beta Centauri", "Castor and Pollux", "Rigel and Betelgeuse", "Vega and Altair"], 0, "They point toward the Southern Cross from Centaurus."),
  mc("How many modern constellations are there?", ["48", "72", "88", "100"], 2, "88, formalised by the IAU in 1930."),
  mc("Orion is best viewed in Sydney in which season?", ["Winter", "Summer", "Autumn", "Spring"], 1, "High overhead on summer evenings (December–February)."),
  mc("Which star is the brightest in the night sky?", ["Vega", "Sirius", "Canopus", "Arcturus"], 1, "Sirius (α CMa) at magnitude −1.46."),
  mc("Canopus, the 2nd brightest star, is in...", ["Puppis", "Carina", "Vela", "Orion"], 1, "Alpha Carinae — a southern signpost."),
  mc("The 'Saucepan' is an asterism in which constellation?", ["Crux", "Orion", "Taurus", "Leo"], 1, "Also known as Orion's Belt and Sword — the Saucepan is an Aussie name."),
  mc("Scorpius is shaped like...", ["A bow", "A scorpion with a curving tail", "A teapot", "A bear"], 1, "The tail hooks around, ending near Sagittarius."),
  mc("The bright red star in Scorpius is...", ["Betelgeuse", "Antares", "Aldebaran", "Arcturus"], 1, "Antares, a red supergiant — 'rival of Mars'."),
  mc("Sagittarius has a famous asterism called the...", ["Teapot", "Kettle", "Mug", "Bucket"], 0, "The Teapot points to the Milky Way's centre."),
  mc("The ecliptic is...", ["The Sun's apparent path through the sky", "A constellation", "An asterism", "The Milky Way"], 0, "It passes through the 12 zodiac constellations (plus Ophiuchus)."),
  mc("An 'asterism' is...", ["An official constellation", "A recognisable pattern that isn't a constellation", "A star cluster", "A meteor shower"], 1, "E.g., the Summer Triangle, the Saucepan, the Teapot."),
  mc("Which constellation contains the Pleiades?", ["Orion", "Taurus", "Cancer", "Gemini"], 1, "The Seven Sisters, open cluster M45 in Taurus."),
  mc("Alpha Centauri is how many light-years away?", ["0.4", "4.37", "12", "40"], 1, "Our nearest stellar system — the triple system Alpha Cen A, B and Proxima."),
  mc("The Milky Way band you see overhead is...", ["Clouds", "Starlight from our galaxy's disk", "The Magellanic Clouds", "Reflection from the Moon"], 1, "Billions of unresolved stars along our galaxy's plane."),
  mc("Which constellation depicts a hunter?", ["Orion", "Leo", "Taurus", "Hydra"], 0, "Orion, with his belt, sword and shield."),
  mc("What does circumpolar mean?", ["A star that never sets from your latitude", "A star near the ecliptic", "A red star", "A variable star"], 0, "From Sydney, Crux and nearby stars barely dip below the horizon."),
  mc("The SCP (South Celestial Pole) is found by...", ["Extending the Pointers", "Extending Crux ~4.5 times its long axis", "Finding Polaris", "Using the Moon"], 1, "Crux long axis extended toward Octans reaches the SCP."),
  mc("What colour are the brightest stars?", ["Red", "Yellow", "Blue-white", "Green"], 2, "Hot, massive stars appear blue-white; cool giants are red."),
  mc("Which constellation contains the Andromeda Galaxy?", ["Pegasus", "Andromeda", "Cassiopeia", "Pisces"], 1, "M31 sits in Andromeda, found using the Pegasus Great Square."),
  mc("The Magellanic Clouds are best seen from...", ["Northern Hemisphere", "Southern Hemisphere", "Equator only", "Nowhere"], 1, "They never rise high from the north but are brilliant from Sydney."),
  mc("Which bright star marks Orion's left shoulder?", ["Rigel", "Bellatrix", "Betelgeuse", "Saiph"], 2, "Betelgeuse — a red supergiant expected to go supernova someday."),
  mc("Leo's brightest star is...", ["Regulus", "Denebola", "Algieba", "Spica"], 0, "Regulus, the 'Little King', lies on the ecliptic."),
  mc("The Zodiac contains how many traditional constellations?", ["10", "12", "13", "14"], 1, "12 in the traditional zodiac; the Sun also passes through Ophiuchus."),
  mc("A seasonal 'Summer Triangle' (Northern hemisphere winter in Sydney) includes...", ["Vega, Deneb, Altair", "Sirius, Procyon, Betelgeuse", "Rigel, Capella, Aldebaran", "Antares, Spica, Arcturus"], 0, "Visible low in our winter evenings; the Winter Triangle is the other one."),
  mc("The 'Winter Triangle' (Sydney summer) consists of...", ["Sirius, Procyon, Betelgeuse", "Vega, Deneb, Altair", "Canopus, Achernar, Fomalhaut", "Rigel, Bellatrix, Saiph"], 0, "A beautiful triangle in our summer evenings."),
  match("Match the star to its constellation", [
    { left: "Betelgeuse", right: "Orion" },
    { left: "Antares", right: "Scorpius" },
    { left: "Regulus", right: "Leo" },
    { left: "Canopus", right: "Carina" },
  ], "Knowing a star pins down its constellation instantly."),
  order("Order these stars from brightest to faintest", ["Sirius", "Canopus", "Alpha Centauri", "Arcturus"], "−1.46, −0.74, −0.27, −0.05."),
  mc("Which constellation has the 'False Cross'?", ["Crux", "Carina/Vela", "Centaurus", "Triangulum Australe"], 1, "The False Cross is formed by stars in Carina and Vela — often mistaken for Crux."),
  mc("The star Achernar marks the end of...", ["The Great Square", "The river Eridanus", "The Milky Way", "Scorpius' tail"], 1, "'Achernar' literally means 'end of the river'."),
];

const dobsonian: QuizQuestion[] = [
  mc("Why cool a telescope before observing?", ["It looks cooler", "Tube currents from a warm mirror blur the image", "To prevent dew", "To save battery"], 1, "30–45 min of passive cooling lets the mirror match ambient temperature."),
  mc("A Dobsonian uses which mount type?", ["Equatorial", "Altazimuth (Alt-Az rocker)", "Fork", "German Equatorial"], 1, "Simple Alt-Az rocker — incredibly stable and intuitive."),
  mc("A 6-inch f/8 Dobsonian typically has a focal length of...", ["600 mm", "900 mm", "1200 mm", "2000 mm"], 2, "A 152 mm f/8 Dob works out to ~1200 mm focal length (152 × 8 ≈ 1216, commonly rounded to 1200 mm)."),
  mc("What is collimation?", ["Cleaning the mirror", "Aligning the primary and secondary mirrors", "Adjusting focus", "Balancing the scope"], 1, "Critical for sharp images — check at every session once learned."),
  mc("Which tool is beginner-friendly for collimating?", ["Laser collimator", "Cheshire eyepiece", "Both can work", "None"], 2, "Cheshires are reliable and cheap; a laser is faster once you trust yours."),
  mc("To calculate magnification, divide...", ["Aperture by focal length", "Eyepiece FL by scope FL", "Scope focal length by eyepiece focal length", "None of the above"], 2, "e.g. 1200 mm / 25 mm = 48x."),
  mc("Useful max magnification for a 6\" Dob under Sydney skies is about...", ["60x", "120x", "200x", "600x"], 2, "Rule of thumb: 2x per mm of aperture ≈ 300x, but seeing often limits to ~180–200x."),
  mc("Dob's biggest advantage is...", ["Computerised GoTo", "Maximum aperture per dollar", "Portability", "Imaging capability"], 1, "A 6\" Dob gives enormous visual performance for its price."),
  mc("A bright finder circle projected onto the sky is a...", ["Laser pointer", "Telrad/Rigel", "Barlow", "Diagonal"], 1, "Zero-magnification reticle finders speed up target acquisition."),
  mc("Eyepiece standard barrel sizes are...", ["0.5\" and 1\"", "1.25\" and 2\"", "2\" and 3\"", "5 mm and 10 mm"], 1, "1.25\" is most common; 2\" gives wider low-power fields."),
  mc("Dew on the secondary mirror is usually treated by...", ["A dew heater or shield", "Wiping the mirror", "Pointing at the Moon", "Ignoring it"], 0, "Heated dew strips and shrouds are lifesavers in humid Sydney nights."),
  mc("Balancing a Dob with a heavy eyepiece usually means...", ["Adding a counterweight to the tube", "Tightening the altitude bearing", "Moving the focuser", "Ignoring"], 0, "Magnetic or stick-on counterweights restore balance."),
  mc("When star-testing, a well-collimated scope shows...", ["Asymmetric rings", "Concentric rings around a central dot", "A triangle", "Nothing"], 1, "Defocus a bright star and look for concentric diffraction rings."),
  mc("'Seeing' refers to...", ["Transparency", "Atmospheric steadiness", "Moon phase", "Light pollution"], 1, "Good seeing = steady atmosphere = crisp planetary views."),
  mc("'Transparency' refers to...", ["How clear the air is of haze/dust", "Atmospheric steadiness", "Eyepiece quality", "Focal length"], 0, "High transparency helps faint DSOs; steady seeing helps planets."),
  mc("A Cheshire eyepiece has...", ["A crosshair and a bright ring/pinhole", "A laser", "A filter", "A diagonal"], 0, "Align primary and secondary using the cross and reflection of the pupil."),
  mc("Why does a Dob's view appear upside-down / mirror-reversed?", ["It's broken", "Newtonian optics invert and may flip the image", "It's the eyepiece", "The atmosphere"], 1, "Totally normal for reflectors; irrelevant at night."),
  mc("Red-dot finders should be aligned in...", ["The dark", "Daylight on a distant object", "At zenith", "With a filter on"], 1, "Aim at a distant treetop or antenna by day — easy to align precisely."),
  mc("Focus should be achieved...", ["Quickly, one turn at a time", "Slowly, with tiny adjustments", "By tapping the scope", "Never"], 1, "Fine focus is key — lock in the sharpest point patiently."),
  mc("A 2x Barlow doubles...", ["Aperture", "Focal length (and magnification)", "Field of view", "Exit pupil"], 1, "Useful for effectively doubling your eyepiece kit."),
  mc("Which direction does the image shift when you push the scope left (Alt-Az)?", ["Same direction", "Opposite direction", "It doesn't move", "Upward"], 1, "You push the scope the opposite way from where you want the image to go (in the eyepiece)."),
  mc("The focal ratio of a 152 mm Dob with a 1200 mm focal length is...", ["f/4", "f/6", "f/8 (≈ f/7.9)", "f/12"], 2, "1200 / 152 ≈ 7.9."),
  mc("A longer focal-length eyepiece gives...", ["More magnification", "Less magnification", "No change", "Different colour"], 1, "More mm = less magnification = wider view."),
  mc("The Dob's ground board lets it...", ["Rotate (azimuth)", "Tilt (altitude)", "Move horizontally", "Fly"], 0, "The rocker box swings up/down (altitude); the ground board rotates for azimuth."),
  mc("Best practice for transporting a Dob is...", ["Carry tube and base separately", "Carry assembled over your shoulder", "Drag it", "Disassemble the mirror"], 0, "Separate base and tube, place tube on padded back seat."),
  mc("Which accessory preserves your dark adaption?", ["White flashlight", "Red torch with dim setting", "Phone screen full brightness", "Overhead light"], 1, "Dark adaption takes 20+ minutes; even brief white light resets it."),
  mc("If your view is fuzzy only at high power, likely causes include...", ["Perfect seeing", "Collimation off and/or bad seeing", "Clouds always", "Eyepiece always"], 1, "High power magnifies collimation errors and atmospheric turbulence."),
  mc("What is 'first light'?", ["A telescope's first use", "A meteor", "An eclipse", "A filter"], 0, "The first time a telescope sees the sky after setup."),
  match("Match the Dob part to its function", [
    { left: "Primary mirror", right: "Gathers light" },
    { left: "Secondary mirror", right: "Redirects light to the focuser" },
    { left: "Focuser", right: "Holds the eyepiece, adjusts focus" },
    { left: "Telrad", right: "Zero-power sight for target finding" },
  ], "Know your scope — the pieces and purposes."),
  order("Logical order for a Dob session setup", [
    "Place Dob outside to cool",
    "Collimate while cooling",
    "Align finder on distant object / bright star",
    "Start observing with low-power eyepiece",
  ], "Cool first, collimate, align finder, then observe from low to high power."),
  mc("If stars appear as short streaks, the likely cause is...", ["Moon too bright", "Mount wobbling or scope not settled", "Aperture too small", "Wrong eyepiece"], 1, "Tripod/floor vibration, or you're moving too fast — let it settle."),
];

const eyepieces: QuizQuestion[] = [
  mc("Magnification = ", ["Eyepiece FL / Scope FL", "Scope FL / Eyepiece FL", "Aperture × FL", "1 / FL"], 1, "e.g. 1200mm / 10mm = 120x."),
  mc("Apparent field of view (AFOV) describes...", ["Sky area covered", "How wide the eyepiece looks to your eye", "Focal length", "Magnification"], 1, "True field on sky = AFOV / magnification."),
  mc("A Plössl eyepiece usually has...", ["~82° AFOV", "~50° AFOV", "~30° AFOV", "~100° AFOV"], 1, "Classic Plössl is ~50° — affordable and sharp."),
  mc("Exit pupil = ", ["EP focal length / f-ratio", "EP focal length × aperture", "Magnification × aperture", "1 / f-ratio"], 0, "Keep it below your dark-adapted pupil (~5–7 mm) to avoid wasting light."),
  mc("Too high exit pupil results in...", ["Sharper images", "Wasted aperture + washed-out sky", "Brighter stars", "Better contrast"], 1, "Background appears grey and contrast drops."),
  mc("A shorter-focal-length eyepiece gives...", ["Lower magnification", "Higher magnification and smaller true FOV", "Bigger field", "No difference"], 1, "Trade field for magnification."),
  mc("A wide-angle 82° eyepiece gives you...", ["A porthole view", "A 'spacewalk' immersive experience", "No difference from Plössl", "Worse sharpness always"], 1, "The eye can wander around the field — brilliant on deep sky."),
  mc("Eye relief is...", ["Glasses-wearer friendly distance from lens to eye", "Eye rest time", "Focal length", "Aperture"], 0, "Short eye-relief eyepieces force you to press your eye close; long eye-relief is better for glasses wearers."),
  mc("A Barlow multiplies...", ["Aperture", "Magnification (2x/3x)", "Field of view", "Brightness"], 1, "Doubles your eyepiece collection effectively."),
  mc("Parfocal eyepieces...", ["Need no refocus when swapped", "Focus only on planets", "Don't use a focuser", "Focus on galaxies"], 0, "A convenience — useful at star parties."),
  mc("For the Full Moon, the best starting eyepiece is...", ["4mm high-power", "25mm low-power", "2mm", "15mm only"], 1, "Low power fits the full disk and reduces glare."),
  mc("For planets, usually choose...", ["Very low power", "Mid-to-high power that matches seeing conditions", "Widest field possible", "Filters only"], 1, "100–180x is a common sweet spot for Jupiter/Saturn from Sydney."),
  mc("A 2-inch eyepiece is mainly used for...", ["Higher powers", "Wider low-power views requiring larger field stops", "Planets only", "Filters only"], 1, "2\" allows larger field stops and wider true fields on sky."),
  mc("The 'field stop' is...", ["A filter", "The ring inside the eyepiece defining the edge of the visible field", "Focuser stop", "Eye relief"], 1, "Affects the true field of view on sky."),
  mc("A light pollution (UHC) filter helps most with...", ["Planets", "Emission nebulae", "Galaxies", "Star clusters"], 1, "Narrowband filters block skyglow and pass nebular emission lines."),
  mc("An OIII filter passes...", ["Hydrogen-alpha", "Doubly-ionised oxygen lines", "All light", "Infrared"], 1, "OIII gives huge contrast on planetary nebulae like the Ring (M57)."),
  mc("True FOV = ", ["AFOV / magnification", "AFOV × magnification", "Magnification / AFOV", "Aperture × AFOV"], 0, "E.g. 82° / 100x = 0.82° true on sky."),
  mc("A 10 mm eyepiece in a 1200 mm focal-length Dob yields...", ["30x", "60x", "120x", "600x"], 2, "1200 / 10 = 120x."),
  mc("Dew on eyepiece lens is best handled by...", ["Wiping with shirt", "Gentle warm air or dew heater", "Soaking in water", "Freezing"], 1, "Never wipe — use gentle warm airflow or a dedicated dew heater."),
  mc("A Moon filter is typically...", ["A red filter", "A neutral-density filter that dims the view", "A UHC filter", "A polariser only"], 1, "ND or variable polariser reduces glare without affecting colour."),
  mc("An adjustable variable-polarising filter lets you...", ["Block all light", "Tune brightness by rotating filters", "Increase magnification", "Make images darker permanently"], 1, "Two polarisers offset to control transmission — great for different phases of the Moon."),
  mc("A 'Kellner' eyepiece is...", ["A modern ultra-wide", "An older 3-element design, simple but decent", "Only for refractors", "Digital"], 1, "Often bundled with entry scopes — fine at low power."),
  mc("Which eyepiece type is known for huge 100°+ AFOV?", ["Plössl", "Orthoscopic", "Nagler/Ethos-style wide-angle", "Kellner"], 2, "Al Nagler's designs started the ultra-wide revolution."),
  mc("For glasses wearers, prioritise...", ["Short eye relief", "Long eye relief (≥ 15mm)", "Any eyepiece", "None"], 1, "Keeps the full field visible when wearing glasses."),
  mc("An 'orthoscopic' eyepiece is known for...", ["Huge AFOV", "Razor-sharp images over a narrower ~40–45° field", "Filters", "Zooming"], 1, "A planetary observer favourite."),
  mc("Which filter is good for splitting Mars' surface detail?", ["Light red #23A", "Green only", "UHC", "OIII"], 0, "Coloured planetary filters boost contrast on specific features."),
  mc("Too LOW an exit pupil (tiny) causes...", ["Bright images", "Dim images and floaters to become obvious", "Nothing", "Wider view"], 1, "Very high power shrinks the exit pupil, dimming and amplifying eye floaters."),
  match("Match the eyepiece design to a key trait", [
    { left: "Plössl", right: "50° field, affordable & sharp" },
    { left: "Orthoscopic", right: "Razor-sharp narrow-field planetary EP" },
    { left: "Nagler/Ethos", right: "82–100° immersive wide field" },
    { left: "Zoom", right: "Single body, variable focal length" },
  ], "Pick designs by what you like to observe."),
  order("Order these eyepieces by magnification (low → high) in a 1200 mm Dob", ["32mm", "25mm", "10mm", "6mm"], "1200/32≈37x, 1200/25=48x, 1200/10=120x, 1200/6=200x."),
  mc("A good starter kit is often...", ["One 25mm + one 10mm + 2x Barlow", "Only one eyepiece", "Ten eyepieces", "None"], 0, "Covers low, mid, high and (with Barlow) very high power cheaply."),
  mc("Why avoid extreme high magnification on most nights?", ["Magnification is a myth", "Atmospheric seeing blurs detail", "It's illegal", "Expensive"], 1, "Big power amplifies atmospheric turbulence; empty magnification."),
];

const astrophoto: QuizQuestion[] = [
  mc("A Dobsonian is best for...", ["Long-exposure astrophotography", "Visual observing and lucky-imaging planetary", "Wide-field deep sky imaging", "Solar imaging only"], 1, "Alt-Az mounts can't track sidereally well for long exposures — great for visual."),
  mc("EAA stands for...", ["Electronically Assisted Astronomy", "Extra Aperture Augmented", "Eye Adjustment Application", "None"], 0, "Live-stacking short exposures on an affordable camera."),
  mc("For long-exposure deep sky imaging, you need...", ["Alt-Az", "Equatorial mount with accurate tracking", "A Dobsonian", "A fork mount always"], 1, "EQ mounts rotate around the celestial pole to counter Earth's spin."),
  mc("Field rotation affects...", ["EQ mounts", "Alt-Az mounts during long exposures", "Refractors only", "Nothing"], 1, "Objects appear to rotate around the field centre with Alt-Az — a problem for long exposures."),
  mc("Dark frames correct for...", ["Bias", "Sensor thermal noise", "Flat-fielding", "Read noise only"], 1, "Take at same temp and exposure, then subtract."),
  mc("Flat frames correct for...", ["Vignetting and dust shadows", "Thermal noise", "Read noise", "Nothing"], 0, "Illuminate evenly (dawn sky / flat panel) and divide."),
  mc("Bias frames capture...", ["Readout noise at zero exposure", "Dark noise", "Sky brightness", "Star trails"], 0, "Bias removes fixed-pattern readout noise."),
  mc("Stacking many short exposures improves...", ["Only noise", "Signal-to-noise ratio (S/N)", "Resolution only", "Nothing"], 1, "S/N grows with √N of stacked frames."),
  mc("Guiding uses...", ["Another scope/camera to correct mount errors in real time", "Digital smoothing", "A GPS", "Manual nudging"], 0, "PHD2 is the common free guiding software."),
  mc("Polar alignment aligns your mount with...", ["Magnetic north", "The celestial pole", "The Sun", "Zenith"], 1, "For Sydney, the South Celestial Pole — tools like SharpCap help."),
  mc("The 'rule of 500' for untracked Milky Way shots means...", ["Max seconds before trails ≈ 500 / focal length (mm, full-frame eq.)", "500 ISO only", "500 mm lens only", "500 bulb flash"], 0, "Shorter focal length = longer shutter before star trails."),
  mc("A modified DSLR is...", ["Ruined", "Has its IR-cut filter changed to let H-alpha through", "A point-and-shoot", "Useful only for video"], 1, "Astro-modified DSLRs capture hydrogen emission nebulae well."),
  mc("Mono astro cameras vs one-shot colour (OSC):", ["Mono gives higher resolution & flexibility (with filters)", "They're identical", "OSC always better", "Mono can't image"], 0, "Mono requires filter wheel + LRGB/narrowband filters but offers best results."),
  mc("Narrowband imaging uses...", ["Broadband filters", "Very narrow filters (Hα, OIII, SII) that pass only emission lines", "UV filters", "No filters"], 1, "Cuts through severe light pollution; the 'Hubble palette' is SII/Hα/OIII."),
  mc("The Hubble palette typically maps...", ["Hα=green, OIII=blue, SII=red", "SII=red, Hα=green, OIII=blue", "SII=blue, Hα=red, OIII=green", "All the same"], 1, "A classic false-colour rendering for emission nebulae."),
  mc("For starting astrophotography on a budget from Sydney, many beginners choose...", ["$10,000 setup", "Tracking star tracker + DSLR + short lens", "Biggest telescope possible", "A Dobsonian only"], 1, "Sky-Watcher Star Adventurer / iOptron Skyguider type trackers are cheap and effective."),
  mc("Which post-processing tool is most common for amateur astrophoto?", ["Photoshop only", "PixInsight, Siril, Photoshop", "None needed", "A calculator"], 1, "Pros use PixInsight; Siril is a powerful free alternative."),
  mc("Autoguiding cadence is typically about...", ["Once per day", "0.5–3 second exposures continuously", "Only once per image", "Not needed"], 1, "Short guide exposures feed constant corrections to the mount."),
  mc("Image calibration order is generally...", ["Lights only", "Lights − bias − darks, then divide by master flat", "Random", "Dark frames only"], 1, "Standard calibration: subtract bias, darks; divide by flat (flat has bias/dark subtracted too)."),
  mc("Drizzling can help when...", ["Pixels undersample the PSF", "You want to lose detail", "Shrinking images", "Always"], 0, "Sub-pixel shifts + drizzle can recover detail when undersampled."),
  mc("Stars trailing radially (like a bullseye) indicate...", ["Good tracking", "Poor polar alignment or field rotation", "Bad camera", "Bad lens"], 1, "Trails radiating around a point reveal field rotation or polar alignment errors."),
  mc("Planetary imaging uses...", ["Long single exposures", "Thousands of short video frames stacked ('lucky imaging')", "Dark frames only", "Flats only"], 1, "Tools like AutoStakkert! pick the sharpest frames from hundreds; then sharpen in Registax/wavelets."),
  mc("A sturdy tripod is...", ["Optional", "Essential for any camera work", "Just for weight", "For refractors only"], 1, "Vibration is the enemy of sharp images."),
  mc("For smartphone Moon shots through an eyepiece, it helps to...", ["Hand-hold and hope", "Use an adapter that aligns phone over eyepiece", "Flash on", "Zoom digitally only"], 1, "An afocal adapter keeps alignment stable for sharp captures."),
  match("Match the calibration frame to its purpose", [
    { left: "Bias", right: "Removes fixed readout pattern" },
    { left: "Dark", right: "Removes thermal/dark current noise" },
    { left: "Flat", right: "Removes vignetting and dust shadows" },
    { left: "Light", right: "Actual image of the target" },
  ], "Calibration is the unglamorous backbone of good astrophotos."),
  order("Logical beginner astrophoto progression", [
    "Smartphone Milky Way on a tripod",
    "DSLR + wide lens on a star tracker",
    "Small APO refractor on GoTo EQ + DSLR",
    "Cooled astro camera + autoguiding + narrowband",
  ], "Start simple — each step builds more skills and investment."),
  mc("An 'autoguiding' error of up to ~1 arcsec RMS is usually acceptable for...", ["0.5s exposures", "Long narrowband exposures at long focal lengths", "Lunar", "Solar"], 1, "Long-focal-length imaging is sensitive to sub-arcsecond tracking errors."),
  mc("Tracking beats aperture for imaging because...", ["Bigger scope = more noise", "Integration time collects faint signal better than raw aperture", "Aperture doesn't matter", "None"], 1, "Given a tracked mount, even a small scope + long integration beats a huge untracked scope."),
  mc("What's the biggest obstacle for Sydney-based astrophotographers?", ["Weather", "Urban light pollution (but narrowband helps)", "Dark matter", "Jet contrails only"], 1, "Sydney CBD is Bortle 8; narrowband and escape trips to the Blue Mountains help."),
  mc("What does 'seeing' dictate in planetary imaging?", ["File size", "The maximum useful resolution on a given night", "Camera cost", "Latitude"], 1, "Atmospheric turbulence sets the ceiling on planetary detail."),
];

export const quizBanks: QuizBank[] = [
  { topicId: "solar-system", title: "Solar System", questions: solarSystem },
  { topicId: "moon",         title: "The Moon",         questions: moon },
  { topicId: "dso",          title: "Deep Sky Objects", questions: dso },
  { topicId: "constellations", title: "Constellations", questions: constellations },
  { topicId: "dobsonian",    title: "Using a Dobsonian", questions: dobsonian },
  { topicId: "eyepieces",    title: "Eyepieces & Accessories", questions: eyepieces },
  { topicId: "astrophoto",   title: "Astrophotography Intro", questions: astrophoto },
];

/** Pick 5 random questions from the bank for a topic (non-repeating). */
export function sampleQuestions(topicId: string, count = 5): QuizQuestion[] {
  const bank = quizBanks.find((b) => b.topicId === topicId);
  if (!bank) return [];
  const pool = [...bank.questions];
  const picked: QuizQuestion[] = [];
  while (picked.length < count && pool.length) {
    const i = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(i, 1)[0]);
  }
  return picked;
}
