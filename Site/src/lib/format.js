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
