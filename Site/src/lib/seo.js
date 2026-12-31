// SITE_URL — the live production domain. Drives canonical URLs and OG tags,
// so it must match the domain the site is actually served from; otherwise
// search engines treat every page as a duplicate of a canonical that doesn't
// exist. Site/public/robots.txt and Site/public/sitemap.xml hardcode this
// same string (static files Vite serves as-is, not templated) — if it
// changes, change all three together.
export const SITE_URL = "https://neatlyfy.grupototum.com";

export const SITE_NAME = "Neatlyfy";

// Link preview image for every page: public/og-image.jpg, 1200x630. WhatsApp can
// crop it to a centred square, so what matters sits in the middle 630px.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_OG_IMAGE_ALT = "Neatlyfy prototype: Find a pro, not a headache.";

export const DEFAULT_TITLE = `${SITE_NAME}: A cleaner home, without the hassle.`;
export const DEFAULT_DESCRIPTION =
  "Real cleaners. Fair prices. No pressure. Residential, office and post-construction cleaning in the Bay Area.";

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
