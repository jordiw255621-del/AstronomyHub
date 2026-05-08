export interface EquipmentItem {
  id: string;
  category: "Telescope" | "Eyepiece" | "Accessory" | "Mount";
  name: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  priceRange: string;
  beginnerScore: number; // 1-10
}

export const equipmentCatalog: EquipmentItem[] = [
  {
    id: "dobsonian",
    category: "Telescope",
    name: "Dobsonian Reflector (6–10\")",
    bestFor: "Visual deep-sky and planets on a budget",
    pros: [
      "Maximum aperture for your dollar",
      "Extremely simple to set up and use",
      "Great for DSOs (nebulae, galaxies, clusters)",
      "Rock-solid Alt-Az mount",
    ],
    cons: [
      "Bulky — transport can be awkward",
      "Not suited for long-exposure astrophotography",
      "Needs occasional collimation",
    ],
    priceRange: "AU$450 – AU$1,200",
    beginnerScore: 10,
  },
  {
    id: "refractor",
    category: "Telescope",
    name: "Apochromatic Refractor (70–80mm)",
    bestFor: "Lunar/planetary and wide-field astrophotography",
    pros: [
      "Zero maintenance, no collimation",
      "Sharp, high-contrast images",
      "Fantastic for astrophotography when paired with an EQ mount",
    ],
    cons: [
      "Small aperture limits deep-sky visual",
      "APOs get expensive quickly",
    ],
    priceRange: "AU$700 – AU$3,500",
    beginnerScore: 7,
  },
  {
    id: "sct",
    category: "Telescope",
    name: "Schmidt-Cassegrain (SCT) 6–8\"",
    bestFor: "Versatile all-rounder (visual + imaging)",
    pros: [
      "Compact for the aperture",
      "GoTo mounts make targets easy to find",
      "Works for planets, DSOs and imaging",
    ],
    cons: [
      "Higher cost than Dobsonians",
      "Dew shield/heater usually needed",
      "Narrower field of view",
    ],
    priceRange: "AU$1,200 – AU$3,500",
    beginnerScore: 6,
  },
  {
    id: "newtonian-eq",
    category: "Telescope",
    name: "Newtonian on Equatorial Mount",
    bestFor: "Astrophotography on a budget",
    pros: [
      "Fast focal ratios (f/4–f/5) collect light quickly",
      "Good aperture for price",
      "Tracking mount opens imaging possibilities",
    ],
    cons: [
      "Steeper learning curve (balancing, polar alignment)",
      "Collimation must be spot on for imaging",
    ],
    priceRange: "AU$900 – AU$2,500",
    beginnerScore: 5,
  },
  {
    id: "plossl",
    category: "Eyepiece",
    name: "Plössl 25mm / 10mm",
    bestFor: "General purpose low and mid power views",
    pros: ["Affordable", "Sharp in the centre", "Great starter eyepieces"],
    cons: ["Narrow 50° field", "Short eye relief at high power"],
    priceRange: "AU$40 – AU$90",
    beginnerScore: 9,
  },
  {
    id: "wideangle",
    category: "Eyepiece",
    name: "Wide-field 68°–82° (e.g. UWA, ES 82°)",
    bestFor: "Immersive deep-sky viewing",
    pros: ["Huge apparent field — \"spacewalk\" feel", "More comfortable eye relief"],
    cons: ["Much pricier", "Heavy, may need balance counterweight"],
    priceRange: "AU$150 – AU$600",
    beginnerScore: 7,
  },
  {
    id: "barlow",
    category: "Accessory",
    name: "2x Barlow Lens",
    bestFor: "Doubling your eyepiece collection",
    pros: ["Doubles magnification of any eyepiece", "Cheap addition"],
    cons: ["Quality varies wildly — cheap ones soften image"],
    priceRange: "AU$30 – AU$250",
    beginnerScore: 8,
  },
  {
    id: "filter",
    category: "Accessory",
    name: "UHC / OIII Nebula Filters",
    bestFor: "Pulling emission nebulae out of light pollution",
    pros: ["Dramatic contrast boost on nebulae", "Works visually and in photography"],
    cons: ["Does nothing for galaxies, star clusters or planets"],
    priceRange: "AU$90 – AU$250",
    beginnerScore: 6,
  },
  {
    id: "telrad",
    category: "Accessory",
    name: "Telrad / Rigel Finder",
    bestFor: "Quickly pointing a Dobsonian",
    pros: ["Reticle projects onto the sky — super fast", "Works great with star atlases"],
    cons: ["Bulky", "Needs dew shield in humid Sydney nights"],
    priceRange: "AU$70 – AU$130",
    beginnerScore: 9,
  },
  {
    id: "redtorch",
    category: "Accessory",
    name: "Red Head-torch",
    bestFor: "Preserving dark-adapted vision",
    pros: ["Essential — your eyes take 20 min to adapt", "Hands-free"],
    cons: ["Even red light is too bright on many — pick one with dimmer"],
    priceRange: "AU$15 – AU$60",
    beginnerScore: 10,
  },
];
