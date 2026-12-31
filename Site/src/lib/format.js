import { parseDate } from "./date.js";

// Shared currency formatting — Intl.NumberFormat('en-US', ...) per
// NEATLYFY-AUTOLOOP-PROMPT.md section 7 ("Moeda"). Used anywhere a
// cleaningServices/pros `priceFrom` needs to render as a dollar amount.
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// `priceFrom: null` means "custom quote" (see cleaningServices.js `management`
// entry) — never invent a number for it.
export function formatPriceFrom(priceFrom, unit) {
  if (priceFrom == null) return "Custom quote";
  const amount = currency.format(priceFrom);
  if (unit === "hr") return `From ${amount}/hr`;
  if (unit === "load") return `From ${amount}/load`;
  return `From ${amount}`;
}

// `reviews.js` stores `daysAgo` (a relative offset, not a fixed date) per the
// fix documented in spec/composition-map.md: a fixed 2024 date next to a
// "top pro" badge would visibly contradict recent activity as today's date
// moves forward. This renders that offset in en-US, matching
// NEATLYFY-AUTOLOOP-PROMPT.md section 7 ("Datas: Intl.DateTimeFormat en-US").
export function formatDaysAgo(daysAgo) {
  if (daysAgo === 0) return "Today";
  if (daysAgo === 1) return "1 day ago";
  if (daysAgo < 30) return `${daysAgo} days ago`;
  const months = Math.round(daysAgo / 30);
  if (months <= 1) return "1 month ago";
  return `${months} months ago`;
}

// Raw dollar amount, no "From" prefix — for the ERP pages (Fase 5) where a
// value is an exact price/revenue figure, not a service's starting rate.
export function formatCurrency(amount) {
  return currency.format(Number(amount) || 0);
}

// `Intl.DateTimeFormat('en-US', ...)` per NEATLYFY-AUTOLOOP-PROMPT.md
// section 7 ("Datas"). Accepts an ISO string/Date; used by the ERP pages for
// lead `receivedAt` and order `date`/`createdAt`.
const dateFormatter = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" });
export function formatDate(value) {
  if (!value) return "Not set";
  const d = parseDate(value);
  if (Number.isNaN(d.getTime())) return "Not set";
  return dateFormatter.format(d);
}

// "Dec 30", for lists where the year is obvious.
const shortDateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
export function formatShortDate(value) {
  const d = parseDate(value);
  return Number.isNaN(d.getTime()) ? "Not set" : shortDateFormatter.format(d);
}
