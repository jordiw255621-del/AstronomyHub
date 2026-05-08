export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  dateLabel: string;
  category: "discovery" | "mission" | "research" | "observation" | "technology";
  summary: string;
}

export const astronomyNews: NewsItem[] = [
  { id: "n1", title: "Webb captures atmosphere of Earth-sized exoplanet TRAPPIST-1 e", source: "NASA / JPL", date: "2026-04-20", dateLabel: "Apr 20, 2026", category: "discovery",
    summary: "JWST's MIRI detected water vapour and CO₂ in the atmosphere of TRAPPIST-1 e — the first rocky world in the habitable zone with a confirmed atmosphere." },
  { id: "n2", title: "LIGO detects merger of two neutron stars 230 million ly away", source: "LIGO / Virgo", date: "2026-04-12", dateLabel: "Apr 12, 2026", category: "observation",
    summary: "Gravitational-wave signature GW260412 confirmed as a binary neutron-star merger. Follow-up observations in X-ray and radio show a kilonova afterglow." },
  { id: "n3", title: "China's Chang'e 7 touches down on the lunar south pole", source: "CNSA", date: "2026-04-05", dateLabel: "Apr 5, 2026", category: "mission",
    summary: "Chang'e 7 landed near Shackleton crater, deploying a hopper to sample permanently shadowed regions for water ice." },
  { id: "n4", title: "Vera Rubin Observatory publishes first-year alerts catalog", source: "LSST", date: "2026-03-28", dateLabel: "Mar 28, 2026", category: "technology",
    summary: "The 8.4-m flagship survey telescope in Chile released 17 million transient alerts in its first full year, including 1,200 new supernovae." },
  { id: "n5", title: "Astronomers map dark matter web using 30,000 distant galaxies", source: "ESO", date: "2026-03-15", dateLabel: "Mar 15, 2026", category: "research",
    summary: "A weak-lensing survey with ESO's VST produced the highest-resolution map yet of the cosmic web on 500 Mpc scales." },
  { id: "n6", title: "Parker Solar Probe makes closest approach at 6.2 million km", source: "NASA", date: "2026-03-08", dateLabel: "Mar 8, 2026", category: "mission",
    summary: "PSP's 23rd perihelion set a new record. In-situ measurements show the Alfvén surface fluctuates more than models predicted." },
  { id: "n7", title: "First image of the accretion disk around a stellar-mass black hole", source: "ESO / EHT", date: "2026-02-22", dateLabel: "Feb 22, 2026", category: "observation",
    summary: "Using GRAVITY+ at the VLTI, astronomers resolved the inner disk of V404 Cygni, revealing Doppler-shifted material at ~30% the speed of light." },
  { id: "n8", title: "Commercial space station Axiom Module 1 launches", source: "Axiom / SpaceX", date: "2026-02-10", dateLabel: "Feb 10, 2026", category: "mission",
    summary: "First private habitat module docks with the ISS. It will detach in 2028 to become the core of the first commercial space station." },
  { id: "n9", title: "Hubble releases deepest-ever image of Abell 2744", source: "STScI", date: "2026-01-19", dateLabel: "Jan 19, 2026", category: "observation",
    summary: "A 450-hour integration reveals galaxies from just 330 million years after the Big Bang, magnified by gravitational lensing." },
  { id: "n10", title: "Private helium-3 mining mission announces 2029 lunar landing", source: "Intuitive Machines", date: "2026-01-08", dateLabel: "Jan 8, 2026", category: "mission",
    summary: "The commercial prospecting mission IM-10 will survey Mare Tranquillitatis for helium-3 deposits — a possible future fusion fuel." },
  { id: "n11", title: "Dark Energy Survey Y10 results: cosmic tension tightens", source: "DES", date: "2026-02-28", dateLabel: "Feb 28, 2026", category: "research",
    summary: "Tenth-year DES results show a 3.4σ discrepancy with Planck's CMB cosmology — a hint that dark energy might be weakening over time." },
  { id: "n12", title: "Amateur astronomer co-discovers nova in Centaurus with 4\" refractor", source: "AAVSO", date: "2026-04-02", dateLabel: "Apr 2, 2026", category: "observation",
    summary: "An Australian amateur from Mudgee spotted a mag-9 brightening near ζ Cen. Spectroscopy at Siding Spring confirmed a classical nova, now designated V4746 Cen." },
];
