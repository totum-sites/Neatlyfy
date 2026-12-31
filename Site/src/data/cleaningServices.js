// Source of truth for the 14 Cleaning sub-services. Slugs and prices come from
// NEATLYFY-AUTOLOOP-PROMPT.md; order, groups and descriptions from the 2026-12
// mockups. `group` feeds the tabs of the package builder.
export const serviceGroups = [
  { id: "home", label: "Home" },
  { id: "outdoor", label: "Outdoor" },
  { id: "business", label: "Business" },
  { id: "specialty", label: "Specialty" },
];

export const cleaningServices = [
  { slug: "residential-cleaning", name: "Residential Cleaning",       short: "Standard, deep or move-out cleaning",       priceFrom: 55,   unit: "hr",     group: "home" },
  { slug: "window-cleaning",      name: "Window Cleaning",            short: "Streak-free windows, inside and out",       priceFrom: 85,   unit: "job",    group: "outdoor" },
  { slug: "floor-cleaning",       name: "Floor Cleaning",             short: "Hardwood, tile and stone care",             priceFrom: 65,   unit: "hr",     group: "home" },
  { slug: "commercial-cleaning",  name: "Commercial Cleaning",        short: "Cleaning for offices and retail spaces",    priceFrom: 45,   unit: "hr",     group: "business" },
  { slug: "solar-panel-cleaning", name: "Solar Panel Cleaning",       short: "Remove buildup from solar panels",          priceFrom: 180,  unit: "job",    group: "outdoor" },
  { slug: "gutter-cleaning",      name: "Gutter Cleaning",            short: "Clear leaves and debris from gutters",      priceFrom: 120,  unit: "job",    group: "outdoor" },
  { slug: "short-term-rental",    name: "Short-Term Rental Cleaning", short: "Turnovers between guest stays",             priceFrom: 95,   unit: "job",    group: "business" },
  { slug: "garage-cleaning",      name: "Garage Cleaning",            short: "Clear clutter and organize your garage",    priceFrom: 150,  unit: "job",    group: "home" },
  { slug: "basement-cleaning",    name: "Basement Cleaning",          short: "Declutter, sanitize and check for moisture", priceFrom: 175, unit: "job",    group: "home" },
  { slug: "attic-cleaning",       name: "Attic Cleaning",             short: "Clear, sanitize and inspect for pests",     priceFrom: 165,  unit: "job",    group: "home" },
  { slug: "pressure-washing",     name: "Pressure Washing",           short: "Driveways, decks and siding",               priceFrom: 200,  unit: "job",    group: "outdoor" },
  { slug: "junk-removal",         name: "Junk Removal",               short: "Haul away unwanted items",                  priceFrom: 140,  unit: "load",   group: "specialty" },
  { slug: "water-damage-cleanup", name: "Water Damage Cleanup",       short: "Cleanup and drying after a leak or flood",  priceFrom: 350,  unit: "job",    group: "specialty" },
  { slug: "management",           name: "Property Management",        short: "Recurring cleaning for managed properties", priceFrom: null, unit: "custom", group: "business" },
];

export function serviceName(slug) {
  return cleaningServices.find((s) => s.slug === slug)?.name || slug;
}
