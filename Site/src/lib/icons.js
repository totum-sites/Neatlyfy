import * as LucideIcons from "lucide-react";
import { Wrench as FallbackIcon } from "lucide-react";

// `categories.js` stores each category's icon as a Lucide component *name*
// string (e.g. "Sparkles"). This resolves that name to the actual component,
// with a safe fallback so a typo'd name never crashes the page.
export function getCategoryIcon(name) {
  return LucideIcons[name] || FallbackIcon;
}

// `cleaningServices.js` has no icon field of its own (it's shared, generic
// seed data — see NEATLYFY-AUTOLOOP-PROMPT.md section 4). Icons here are a
// Fase 2 presentation choice, keyed by slug, so the 14 sub-services read as
// distinct at a glance instead of repeating one generic "cleaning" icon.
export const cleaningServiceIcons = {
  "window-cleaning": LucideIcons.AppWindow,
  "solar-panel-cleaning": LucideIcons.Sun,
  "gutter-cleaning": LucideIcons.CloudRain,
  "floor-cleaning": LucideIcons.Layers,
  "commercial-cleaning": LucideIcons.Building2,
  "residential-cleaning": LucideIcons.Home,
  "short-term-rental": LucideIcons.KeyRound,
  "garage-cleaning": LucideIcons.Warehouse,
  "basement-cleaning": LucideIcons.Box,
  "attic-cleaning": LucideIcons.Boxes,
  "pressure-washing": LucideIcons.Waves,
  "junk-removal": LucideIcons.Trash2,
  "water-damage-cleanup": LucideIcons.AlertTriangle,
  management: LucideIcons.Building,
};

export function getCleaningServiceIcon(slug) {
  return cleaningServiceIcons[slug] || LucideIcons.Sparkles;
}
