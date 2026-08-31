// SITE_URL — the live production domain. Drives canonical URLs and OG tags,
// so it must match the domain the site is actually served from; otherwise
// search engines treat every page as a duplicate of a canonical that doesn't
// exist. Site/public/robots.txt and Site/public/sitemap.xml hardcode this
// same string (static files Vite serves as-is, not templated) — if it
// changes, change all three together.
export const SITE_URL = "https://neatlyfy.grupototum.com";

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
