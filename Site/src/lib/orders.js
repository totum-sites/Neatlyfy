import { parseDate, toLocalIsoDate, todayLocalIso } from "./date.js";

const OPEN_STATUSES = ["scheduled", "in_progress"];

// Open orders dated today or later, soonest first.
export function upcomingOrders(orders, today = todayLocalIso()) {
  return orders
    .filter((o) => {
      if (!OPEN_STATUSES.includes(o.status)) return false;
      const d = parseDate(o.date);
      return !Number.isNaN(d.getTime()) && toLocalIsoDate(d) >= today;
    })
    .sort((a, b) => parseDate(a.date) - parseDate(b.date));
}
