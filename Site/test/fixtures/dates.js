// Run in a child process: the formatter in format.js takes its time zone when
// the module loads, so each zone needs a fresh process.
import { formatDate } from "../../src/lib/format.js";
import { isDateOnly, parseDate, todayLocalIso, toLocalIsoDate } from "../../src/lib/date.js";
import { upcomingOrders } from "../../src/lib/orders.js";

console.log(
  JSON.stringify({
    formatted: formatDate("2026-12-01"),
    firstOfYear: formatDate("2027-01-01"),
    roundTrip: toLocalIsoDate(parseDate("2026-12-01")),
    localMidnight: parseDate("2026-12-01").getHours(),
    fallbacks: [formatDate(""), formatDate("2026-02-31"), formatDate("soon")],
    valid: ["2028-02-29", "2026-02-29", "2026-13-01", "2026-1-1"].map(isDateOnly),
    timestamp: parseDate("2026-12-01T15:30:00Z").getTime(),
    dateObject: parseDate(new Date(0)).getTime(),
    lateEvening: todayLocalIso(new Date(2026, 11, 1, 23, 30)),
    // 04:30 UTC on Dec 2 is still the evening of Dec 1 in the US.
    instant: todayLocalIso(new Date("2026-12-02T04:30:00Z")),
    upcomingToday: upcomingOrders([{ status: "scheduled", date: "2026-12-01" }], "2026-12-01").length,
  })
);
