// The cities of data/market.js with what a customer page needs.
// `zips` are the main ZIP codes of each city, not official boundaries: some are
// shared with neighbors, so the form only suggests the city and lets people
// change it. `homes` and `tip` are general knowledge about the city, never a
// claim about how many pros or jobs Neatlyfy has there.
export const areas = [
  {
    slug: "san-francisco",
    name: "San Francisco",
    zips: [
      "94102", "94103", "94104", "94105", "94107", "94108", "94109", "94110", "94111", "94112",
      "94114", "94115", "94116", "94117", "94118", "94121", "94122", "94123", "94124", "94127",
      "94129", "94130", "94131", "94132", "94133", "94134", "94158",
    ],
    homes: "Flats, condos and older row houses, many with stairs and no driveway.",
    tip: "Parking is hard on many blocks. Say where a pro can unload and how many flights of stairs there are.",
    services: ["residential-cleaning", "window-cleaning", "commercial-cleaning", "short-term-rental"],
  },
  {
    slug: "oakland",
    name: "Oakland",
    zips: [
      "94601", "94602", "94603", "94605", "94606", "94607", "94609", "94610", "94611", "94612",
      "94618", "94619", "94621",
    ],
    homes: "Houses, apartments and lofts, from the flats to the hills.",
    tip: "For a garage or a junk haul, add a photo. It is the fastest way to get a price that holds.",
    services: ["residential-cleaning", "floor-cleaning", "junk-removal", "water-damage-cleanup"],
  },
  {
    slug: "berkeley",
    name: "Berkeley",
    zips: ["94702", "94703", "94704", "94705", "94707", "94708", "94709", "94710"],
    homes: "Many older houses with wood floors, plus apartments near the campus.",
    tip: "Tell pros what your floors are made of. Wood, tile and stone need different products.",
    services: ["residential-cleaning", "floor-cleaning", "short-term-rental", "window-cleaning"],
  },
  {
    slug: "san-jose",
    name: "San Jose",
    zips: [
      "95110", "95111", "95112", "95113", "95116", "95117", "95118", "95119", "95120", "95121",
      "95122", "95123", "95124", "95125", "95126", "95127", "95128", "95129", "95130", "95131",
      "95132", "95133", "95134", "95135", "95136", "95138", "95139", "95148",
    ],
    homes: "Mostly single-family homes, with condos and townhomes too.",
    tip: "If you live in a gated community, say so in the access notes. Give the code straight to the pro on the day, not in the form.",
    services: ["residential-cleaning", "floor-cleaning", "garage-cleaning", "pressure-washing"],
  },
  {
    slug: "palo-alto",
    name: "Palo Alto",
    zips: ["94301", "94303", "94304", "94306"],
    homes: "Single-family homes, condos and offices under a lot of tree cover.",
    tip: "Leaves fill gutters and roofs. Say how many stories the house has so pros bring the right ladder.",
    services: ["residential-cleaning", "window-cleaning", "gutter-cleaning", "commercial-cleaning"],
  },
  {
    slug: "fremont",
    name: "Fremont",
    zips: ["94536", "94538", "94539", "94555"],
    homes: "Suburban houses, townhomes and business parks.",
    tip: "Say how many rooms and bathrooms you have, and which ones matter most. The price gets closer to the real job.",
    services: ["residential-cleaning", "garage-cleaning", "junk-removal", "commercial-cleaning"],
  },
  {
    slug: "walnut-creek",
    name: "Walnut Creek",
    zips: ["94595", "94596", "94597", "94598"],
    homes: "Houses, condos and townhomes, many close to the hills.",
    tip: "For solar panels, say how many you have and whether the roof is easy to reach.",
    services: ["residential-cleaning", "solar-panel-cleaning", "gutter-cleaning", "pressure-washing"],
  },
];

export const isZip = (value) => /^\d{5}$/.test(value);

export function areaByZip(zip) {
  return areas.find((area) => area.zips.includes(zip)) ?? null;
}

// A ZIP outside the lists above is still accepted: the team checks case by case
// if a pro can go there. The label says so, or it would read as the city itself.
export const isZipToCheck = (zip) => isZip(zip) && !areaByZip(zip);

export function placeLabel(city, zip) {
  if (city && isZipToCheck(zip)) return `${zip}, near ${city} (ZIP to check)`;
  return [city, zip].filter(Boolean).join(", ");
}
