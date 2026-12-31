// A date-only string has no time zone. `new Date("2026-12-01")` reads it as UTC
// midnight, which is still Nov 30 in the US, so build it from local parts.
const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

// Returns an Invalid Date (NaN time) for anything that is not a real date.
export function parseDate(value) {
  if (value instanceof Date) return new Date(value.getTime());
  if (typeof value !== "string") return new Date(typeof value === "number" ? value : NaN);
  const match = DATE_ONLY.exec(value);
  if (!match) return new Date(value);
  const [year, month, day] = match.slice(1).map(Number);
  const d = new Date(2000, 0, 1);
  d.setFullYear(year, month - 1, day);
  // setFullYear rolls 2026-02-31 over into March.
  return d.getMonth() === month - 1 && d.getDate() === day ? d : new Date(NaN);
}

export function isDateOnly(value) {
  return typeof value === "string" && DATE_ONLY.test(value) && !Number.isNaN(parseDate(value).getTime());
}

// Local calendar day as "YYYY-MM-DD". toISOString() would give the UTC day.
export function toLocalIsoDate(date) {
  const pad = (n, size = 2) => String(n).padStart(size, "0");
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayLocalIso(now = new Date()) {
  return toLocalIsoDate(now);
}
