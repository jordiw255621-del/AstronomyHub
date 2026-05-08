export interface SkyEvent {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  type: "meteor" | "eclipse" | "planet" | "moon" | "occultation" | "comet" | "opposition";
  description: string;
  visibility: string;
}

export const skyEvents: SkyEvent[] = [
  { id: "e1", title: "η-Aquariids meteor shower peak", date: "2026-05-06T00:00:00Z", dateLabel: "May 6, 2026", type: "meteor",
    description: "Debris from Halley's Comet. Sydney sees ~30 meteors/hr before dawn; radiant rises around 2am.",
    visibility: "Best after 2:00 am, low east — look half the sky away from the radiant for longer trails." },
  { id: "e2", title: "Saturn at opposition", date: "2026-09-01T00:00:00Z", dateLabel: "Sep 1, 2026", type: "opposition",
    description: "Saturn at its closest and brightest — mag 0.4, rings tilted ~3°. Rises at sunset, up all night.",
    visibility: "Perfect for any telescope — Cassini division, Titan and cloud banding visible." },
  { id: "e3", title: "Perseids meteor shower (low from Sydney)", date: "2026-08-12T00:00:00Z", dateLabel: "Aug 12, 2026", type: "meteor",
    description: "Northern-hemisphere favourite. From Sydney the radiant barely clears the horizon — ~5–10 meteors/hr.",
    visibility: "Look low-north after midnight; better for long earth-grazers." },
  { id: "e4", title: "Total lunar eclipse", date: "2026-03-03T00:00:00Z", dateLabel: "Mar 3, 2026", type: "eclipse",
    description: "Totality lasts 58 minutes, Moon turns deep red. Visible from all of Australia.",
    visibility: "Starts 8:47 pm AEDT, maximum 10:33 pm. No equipment needed — naked-eye friendly." },
  { id: "e5", title: "Jupiter at opposition", date: "2026-10-04T00:00:00Z", dateLabel: "Oct 4, 2026", type: "opposition",
    description: "Jupiter reaches mag −2.9 at opposition. Rises at sunset, ideal for all-night observation.",
    visibility: "Cloud bands, Great Red Spot and Galilean moons all crisp in any scope." },
  { id: "e6", title: "Geminids meteor shower peak", date: "2026-12-14T00:00:00Z", dateLabel: "Dec 14, 2026", type: "meteor",
    description: "The year's richest shower — up to 120 meteors/hr at peak. Asteroid-origin, so slow and colourful.",
    visibility: "Radiant high after midnight. Warm December nights make it a favourite in Sydney." },
  { id: "e7", title: "Venus at greatest elongation east", date: "2026-06-01T00:00:00Z", dateLabel: "Jun 1, 2026", type: "planet",
    description: "Venus at its highest evening position — 45° east of the Sun. Brilliant 'evening star'.",
    visibility: "Look west after sunset. Binoculars show a half-phase like a miniature moon." },
  { id: "e8", title: "Mercury at greatest western elongation", date: "2026-05-21T00:00:00Z", dateLabel: "May 21, 2026", type: "planet",
    description: "Best morning apparition of Mercury — 25° west of the Sun at mag 0.3.",
    visibility: "Look east ~30 minutes before sunrise. Binoculars help pick it from twilight." },
  { id: "e9", title: "Moon occults the Pleiades", date: "2026-07-30T00:00:00Z", dateLabel: "Jul 30, 2026", type: "occultation",
    description: "A waning gibbous moon passes through the Pleiades star cluster.",
    visibility: "Visible from Sydney 3:00 am–5:00 am. Binoculars show stars vanishing at the moon's dark limb." },
  { id: "e10", title: "Comet C/2024 X1 (Panstarrs) perihelion", date: "2026-11-15T00:00:00Z", dateLabel: "Nov 15, 2026", type: "comet",
    description: "Predicted ~mag 7, possibly naked-eye from dark sites. Trajectory favours the southern hemisphere.",
    visibility: "Best from Bortle 4 or darker — Blue Mountains strongly recommended." },
  { id: "e11", title: "Mars-Jupiter close conjunction", date: "2026-11-24T00:00:00Z", dateLabel: "Nov 24, 2026", type: "planet",
    description: "Mars and Jupiter within 0.5° of each other — both fit in a low-power eyepiece field.",
    visibility: "Visible east-southeast after 10:00 pm. Spectacular in binoculars and finder scopes." },
  { id: "e12", title: "International Space Station super-bright pass", date: "2026-05-12T20:15:00Z", dateLabel: "May 12, 2026 · 8:15 pm", type: "planet",
    description: "ISS reaches mag −3.7 on a high 78° pass — brighter than Venus.",
    visibility: "Look south-west. The ISS will arc overhead and disappear into Earth's shadow after 4 minutes." },
];
