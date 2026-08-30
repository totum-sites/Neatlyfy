// SITE_URL — PLACEHOLDER. Neatlyfy doesn't have a confirmed production
// domain yet (no custom domain, no locked Vercel project URL). Using the
// product's own name as a .com, same convention already established for
// CONTACT_EMAIL ("hello@neatlyfy.com") in Contact.jsx — it's the product's
// own identity, not a fabricated third-party fact. Rael: replace with the
// real production URL (custom domain or the final vercel.app URL) before
// go-live, and update Site/public/robots.txt + Site/public/sitemap.xml to
// match (they hardcode the same string since they're static files Vite
// serves as-is, not templated).
export const SITE_URL = "https://neatlyfy.com";

export const SITE_NAME = "Neatlyfy";

// Reuses the Home hero photo — already validated (HTTP 200 + visually
// content-checked, see AUTOLOOP_LOG.md Fase 2) — as the site-wide default OG
// image. Per Fase 6 scope: "pode reaproveitar uma imagem já validada nas
// fases anteriores como OG image padrão se não houver uma dedicada."
export const DEFAULT_OG_IMAGE =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80";

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
