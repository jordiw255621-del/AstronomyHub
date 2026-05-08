export interface ObservingSpot {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  bortle: number;
  note: string;
  custom?: boolean;
}

export const defaultSpots: ObservingSpot[] = [
  { id: "blackheath", name: "Blackheath (Blue Mountains)", region: "NSW", lat: -33.6368, lon: 150.2874, bortle: 4, note: "Popular Blue Mountains dark site, easy access from Sydney." },
  { id: "kanangra", name: "Kanangra-Boyd NP", region: "NSW", lat: -33.9870, lon: 150.0830, bortle: 3, note: "Very dark skies, remote. Watch for wildlife and cold nights." },
  { id: "royal-np", name: "Royal National Park", region: "NSW", lat: -34.1333, lon: 151.0667, bortle: 5, note: "Closer to Sydney but some light dome to the north." },
  { id: "camden", name: "Camden outskirts", region: "NSW", lat: -34.0536, lon: 150.6960, bortle: 5, note: "Semi-rural, good for Moon & planets." },
  { id: "belanglo", name: "Belanglo State Forest", region: "NSW", lat: -34.5000, lon: 150.1667, bortle: 3, note: "Dark forest site, Southern Highlands." },
  { id: "mudgee", name: "Mudgee region", region: "NSW", lat: -32.5944, lon: 149.5880, bortle: 2, note: "Excellent dark sky a few hours from Sydney." },
  { id: "warrumbungle", name: "Warrumbungle Dark Sky Park", region: "NSW", lat: -31.2840, lon: 149.0670, bortle: 1, note: "Australia's first Dark Sky Park. Truly world-class." },
];
