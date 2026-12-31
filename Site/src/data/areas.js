// The neighborhoods of data/market.js with what a customer page needs.
// `zips` are the main ZIP codes of each area, not official boundaries: some are
// shared with neighbors, so the form only suggests the area and lets people
// change it. `homes` and `tip` are general knowledge about the area, never a
// claim about how many pros or jobs Neatlyfy has there.
export const areas = [
  {
    slug: "brickell",
    name: "Brickell",
    zips: ["33129", "33130", "33131"],
    homes: "Mostly high-rise condos, with offices on the main avenues.",
    tip: "Check your building's rules first. Many ask for an elevator booking or the cleaner's name at the front desk.",
    services: ["residential-cleaning", "window-cleaning", "commercial-cleaning", "short-term-rental"],
  },
  {
    slug: "coconut-grove",
    name: "Coconut Grove",
    zips: ["33133"],
    homes: "Houses, townhomes and condos under a lot of tree cover.",
    tip: "Leaves fill gutters and roofs quickly here. Say how many stories the house has so pros bring the right ladder.",
    services: ["gutter-cleaning", "pressure-washing", "residential-cleaning", "solar-panel-cleaning"],
  },
  {
    slug: "coral-gables",
    name: "Coral Gables",
    zips: ["33134", "33146"],
    homes: "Mostly single-family homes, many with tile, stone or wood floors.",
    tip: "Tell pros what your floors are made of. Natural stone and wood need different products.",
    services: ["residential-cleaning", "floor-cleaning", "window-cleaning", "pressure-washing"],
  },
  {
    slug: "hialeah",
    name: "Hialeah",
    zips: ["33010", "33012", "33013", "33014", "33015", "33016", "33018"],
    homes: "Single-family homes, duplexes and many small businesses.",
    tip: "For a garage or a junk haul, add a photo. It is the fastest way to get a price that holds.",
    services: ["residential-cleaning", "garage-cleaning", "junk-removal", "commercial-cleaning"],
  },
  {
    slug: "kendall",
    name: "Kendall",
    zips: ["33156", "33173", "33176", "33183", "33186", "33193"],
    homes: "Suburban houses and townhome communities.",
    tip: "If you live in a gated community, leave the gate code or the guest list steps in the access notes.",
    services: ["residential-cleaning", "floor-cleaning", "garage-cleaning", "pressure-washing"],
  },
  {
    slug: "little-havana",
    name: "Little Havana",
    zips: ["33125", "33135"],
    homes: "Apartments, duplexes and older houses.",
    tip: "Street parking is tight. Tell pros where they can unload equipment.",
    services: ["residential-cleaning", "floor-cleaning", "junk-removal", "water-damage-cleanup"],
  },
  {
    slug: "wynwood",
    name: "Wynwood",
    zips: ["33127"],
    homes: "Lofts, short-term rentals, studios and shops.",
    tip: "For rentals, send check-out and check-in times. The gap between guests decides how many people a pro brings.",
    services: ["short-term-rental", "commercial-cleaning", "residential-cleaning", "window-cleaning"],
  },
];

export const isZip = (value) => /^\d{5}$/.test(value);

export function areaByZip(zip) {
  return areas.find((area) => area.zips.includes(zip)) ?? null;
}
