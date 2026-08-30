// Source of truth for the 14 Cleaning sub-services. Verbatim per
// spec/design-tokens.json + NEATLYFY-AUTOLOOP-PROMPT.md — do not edit ad hoc,
// update the prompt/spec and resync instead.
export const cleaningServices = [
  { slug: "window-cleaning",         name: "Window Cleaning",         short: "Streak-free windows, inside and out",        priceFrom: 85,  unit: "job" },
  { slug: "solar-panel-cleaning",    name: "Solar Panel Cleaning",    short: "Restore full efficiency to your solar array", priceFrom: 180, unit: "job" },
  { slug: "gutter-cleaning",         name: "Gutter Cleaning",         short: "Prevent water damage before the next storm",  priceFrom: 120, unit: "job" },
  { slug: "floor-cleaning",          name: "Floor Cleaning",          short: "Deep clean for hardwood, tile, and stone",    priceFrom: 65,  unit: "hr" },
  { slug: "commercial-cleaning",     name: "Commercial Cleaning",     short: "Reliable janitorial for offices and retail",  priceFrom: 45,  unit: "hr" },
  { slug: "residential-cleaning",    name: "Residential Cleaning",    short: "Standard, deep, and move-in/out cleaning",    priceFrom: 55,  unit: "hr" },
  { slug: "short-term-rental",       name: "Short-Term Rental Cleaning", short: "Turnover-ready in hours for Airbnb hosts", priceFrom: 95,  unit: "job" },
  { slug: "garage-cleaning",         name: "Garage Cleaning",         short: "From clutter to organized in one visit",       priceFrom: 150, unit: "job" },
  { slug: "basement-cleaning",       name: "Basement Cleaning",       short: "Declutter, sanitize, and moisture check",      priceFrom: 175, unit: "job" },
  { slug: "attic-cleaning",          name: "Attic Cleaning",          short: "Clear, sanitize, and inspect for pests",       priceFrom: 165, unit: "job" },
  { slug: "pressure-washing",        name: "Pressure Washing",        short: "Driveways, decks, and siding, restored like new", priceFrom: 200, unit: "job" },
  { slug: "junk-removal",            name: "Junk Removal",            short: "Haul away what you no longer need",             priceFrom: 140, unit: "load" },
  { slug: "water-damage-cleanup",    name: "Water Damage Cleanup",    short: "24/7 emergency response and drying",            priceFrom: 350, unit: "job" },
  { slug: "management",              name: "Property Management",     short: "Ongoing cleaning contracts for property managers", priceFrom: null, unit: "custom" },
];
