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
