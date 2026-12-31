// Icons are imported by name, never as a namespace. `import * as LucideIcons`
// defeats tree-shaking — the bundler can't know which members a dynamic
// `LucideIcons[name]` lookup will touch, so it keeps every icon in the
// library. That alone accounted for most of the entry chunk. Naming each icon
// costs a line and lets the bundler drop the ~1600 we don't use.
//
// Adding a category or sub-service icon means adding its import here and its
// entry in the map below; a name missing from the registry falls back rather
// than crashing.
import {
  AlertTriangle,
  AppWindow,
  BookOpen,
  Boxes,
  Bug,
  Building,
  Building2,
  Camera,
  CloudRain,
  Refrigerator,
  Hammer,
  Home,
  KeyRound,
  Layers,
  Paintbrush,
  Palette,
  PawPrint,
  Ruler,
  Sparkles,
  Sun,
  Trash2,
  Trees,
  Truck,
  Warehouse,
  Waves,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

const FallbackIcon = Wrench;

// `categories.js` stores each category's icon as a Lucide component *name*
// string (e.g. "Sparkles"). This registry resolves that name to the actual
// component, with a safe fallback so a typo'd name never crashes the page.
const CATEGORY_ICONS = {
  Sparkles,
  Wrench,
  Zap,
  Truck,
  Paintbrush,
  Trees,
  Wind,
  Hammer,
  Ruler,
  Home,
  Bug,
  Refrigerator,
  Palette,
  Camera,
  BookOpen,
  PawPrint,
};

export function getCategoryIcon(name) {
  return CATEGORY_ICONS[name] || FallbackIcon;
}

// `cleaningServices.js` has no icon field of its own (it's shared, generic
// seed data — see NEATLYFY-AUTOLOOP-PROMPT.md section 4). Icons here are a
// Fase 2 presentation choice, keyed by slug, so the 14 sub-services read as
// distinct at a glance instead of repeating one generic "cleaning" icon.
export const cleaningServiceIcons = {
  "window-cleaning": AppWindow,
  "solar-panel-cleaning": Sun,
  "gutter-cleaning": CloudRain,
  "floor-cleaning": Layers,
  "commercial-cleaning": Building2,
  "residential-cleaning": Home,
  "short-term-rental": KeyRound,
  "garage-cleaning": Warehouse,
  "basement-cleaning": Boxes,
  "attic-cleaning": Home,
  "pressure-washing": Waves,
  "junk-removal": Trash2,
  "water-damage-cleanup": AlertTriangle,
  management: Building,
};

export function getCleaningServiceIcon(slug) {
  return cleaningServiceIcons[slug] || Sparkles;
}
