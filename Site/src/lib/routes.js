import { areas } from "../data/areas.js";
import { categories } from "../data/categories.js";
import { pros } from "../data/pros.js";

// Every public page. The build writes one HTML file for each of these.
export const PUBLIC_ROUTES = [
  "/",
  "/categories",
  ...categories.map((category) => `/categories/${category.slug}`),
  ...areas.map((area) => `/categories/cleaning/${area.slug}`),
  "/catalog/cleaning",
  "/pros",
  ...pros.map((pro) => `/pros/${pro.slug}`),
  "/become-a-pro",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

// Screens that are not prerendered. nginx.conf and vercel.json repeat this list.
const APP_ROUTE = /^\/(request|login|client|pro(\/(leads|premium|orders(\/[^/]+)?))?)$/i;

export function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

// `madeFor` is the data-path the build wrote on #root. False means the HTML does
// not belong to this URL and has to be rendered again from scratch.
export function canHydrate(madeFor, pathname) {
  if (!madeFor) return false;
  const path = normalizePath(pathname);
  if (madeFor !== "404") return madeFor === path;
  // /pros/<unknown> has its own "Pro not found" screen, so it is left out.
  const lower = path.toLowerCase();
  return !PUBLIC_ROUTES.includes(lower) && !APP_ROUTE.test(lower) && !/^\/pros\/[^/]+$/.test(lower);
}
